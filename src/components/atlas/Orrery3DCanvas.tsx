import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ALL_CONCEPTS, CONCEPT_MAP, getAncestors, getDescendants } from '../../data/curriculumGraph';
import { REALMS, REALM_ORDER, STRAND_META } from '../../data/realms';
import { ConceptNode, MathStrand, RealmId } from '../../types/curriculum';
import { soundEngine } from '../../audio/soundEngine';

interface Orrery3DCanvasProps {
  selectedId: string | null;
  focusRealm: RealmId | 'all';
  strandFilter: MathStrand | 'all';
  tracePathActive: boolean;
  starsByConcept: Record<string, number>;
  onSelectConcept: (id: string) => void;
  onOpenStudio: (id: string) => void;
}

interface ProjectedLabel {
  id: string;
  x: number;
  y: number;
  title: string;
  grade: string;
  color: string;
  kind: 'selected' | 'hovered' | 'realm';
}

function computeOrreryPosition(node: ConceptNode): [number, number, number] {
  const realmIdx = REALM_ORDER.indexOf(node.realmId);
  const strandRow = STRAND_META[node.strand].rowIndex;
  const colRatio = node.mapCoord.col / 15; // 0 .. 1 across K..12
  const angle = colRatio * Math.PI * 3.1 + (strandRow - 1.5) * 0.36;
  const radius = 5.5 + colRatio * 10.5 + (strandRow - 1.5) * 1.15;
  const y = -5.5 + realmIdx * 2.35 + (strandRow - 1.5) * 0.65;
  return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
}

export const Orrery3DCanvas: React.FC<Orrery3DCanvasProps> = ({
  selectedId,
  focusRealm,
  strandFilter,
  tracePathActive,
  starsByConcept,
  onSelectConcept,
  onOpenStudio,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [webglError, setWebglError] = useState(false);

  const positions = useMemo(() => {
    const map: Record<string, THREE.Vector3> = {};
    for (const c of ALL_CONCEPTS) {
      const [x, y, z] = computeOrreryPosition(c);
      map[c.id] = new THREE.Vector3(x, y, z);
    }
    return map;
  }, []);

  // Store latest dynamic visual state in refs so animation loop reads without rebuilding WebGL
  const stateRef = useRef({
    selectedId,
    hoveredId,
    focusRealm,
    strandFilter,
    tracePathActive,
    starsByConcept,
  });
  stateRef.current = {
    selectedId,
    hoveredId,
    focusRealm,
    strandFilter,
    tracePathActive,
    starsByConcept,
  };

  const flyTargetRef = useRef<{ pos: THREE.Vector3; lookAt: THREE.Vector3 } | null>(null);

  useEffect(() => {
    if (selectedId && positions[selectedId]) {
      const p = positions[selectedId];
      const offset = p.clone().normalize().multiplyScalar(10).add(new THREE.Vector3(0, 4.2, 8));
      flyTargetRef.current = {
        pos: p.clone().add(offset.multiplyScalar(0.65)),
        lookAt: p.clone(),
      };
    } else if (focusRealm !== 'all') {
      const realmIdx = REALM_ORDER.indexOf(focusRealm);
      const y = -5.5 + realmIdx * 2.35;
      const radius = 14 + realmIdx * 2.5;
      flyTargetRef.current = {
        pos: new THREE.Vector3(radius, y + 6.5, radius),
        lookAt: new THREE.Vector3(0, y, 0),
      };
    }
  }, [selectedId, focusRealm, positions]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x070b14, 0.014);

      const camera = new THREE.PerspectiveCamera(
        50,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        200
      );
      camera.position.set(16, 12, 22);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.minDistance = 6;
      controls.maxDistance = 48;
      controls.target.set(0, 0, 0);

      // Lighting
      const ambient = new THREE.AmbientLight(0xcbd5e1, 0.9);
      scene.add(ambient);
      const keyLight = new THREE.PointLight(0xf5b749, 2.2, 80);
      keyLight.position.set(12, 18, 14);
      scene.add(keyLight);
      const rimLight = new THREE.PointLight(0x38bdf8, 1.8, 80);
      rimLight.position.set(-16, -8, -14);
      scene.add(rimLight);

      // Background starfield
      const starCount = 520;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 90;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 60;
        starPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: 0xe2e8f0,
        size: 0.14,
        transparent: true,
        opacity: 0.55,
      });
      scene.add(new THREE.Points(starGeo, starMat));

      // Orbital realm rings
      const disposableGeos: THREE.BufferGeometry[] = [starGeo];
      const disposableMats: THREE.Material[] = [starMat];

      REALM_ORDER.forEach((realmId, idx) => {
        const y = -5.5 + idx * 2.35;
        const radius = 6.5 + idx * 1.8;
        const ringGeo = new THREE.TorusGeometry(radius, 0.035, 10, 120);
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(REALMS[realmId].color),
          transparent: true,
          opacity: 0.16,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = y;
        scene.add(ring);
        disposableGeos.push(ringGeo);
        disposableMats.push(ringMat);
      });

      // Strand crystal geometries
      const strandGeos: Record<MathStrand, THREE.BufferGeometry> = {
        'number-operations': new THREE.OctahedronGeometry(0.46, 0),
        'algebra-functions': new THREE.IcosahedronGeometry(0.46, 0),
        'geometry-spatial': new THREE.DodecahedronGeometry(0.46, 0),
        'data-probability': new THREE.BoxGeometry(0.65, 0.65, 0.65),
      };
      const haloGeo = new THREE.TorusGeometry(0.68, 0.035, 8, 36);
      disposableGeos.push(...Object.values(strandGeos), haloGeo);

      const nodeMeshes: Record<string, THREE.Mesh> = {};
      const haloMeshes: Record<string, THREE.Mesh> = {};
      const pickables: THREE.Object3D[] = [];

      for (const c of ALL_CONCEPTS) {
        const realmColor = new THREE.Color(REALMS[c.realmId].color);
        const mat = new THREE.MeshStandardMaterial({
          color: realmColor,
          emissive: realmColor,
          emissiveIntensity: 0.35,
          roughness: 0.25,
          metalness: 0.3,
          transparent: true,
          opacity: 0.96,
        });
        disposableMats.push(mat);

        const mesh = new THREE.Mesh(strandGeos[c.strand], mat);
        mesh.position.copy(positions[c.id]);
        mesh.userData = { conceptId: c.id };
        scene.add(mesh);
        nodeMeshes[c.id] = mesh;
        pickables.push(mesh);

        const haloMat = new THREE.MeshBasicMaterial({
          color: 0xf5b749,
          transparent: true,
          opacity: 0,
        });
        disposableMats.push(haloMat);
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.copy(positions[c.id]);
        halo.rotation.x = Math.PI * 0.35;
        scene.add(halo);
        haloMeshes[c.id] = halo;
      }

      // Prerequisite curved conduits
      interface EdgeRecord {
        from: string;
        to: string;
        line: THREE.Line;
        mat: THREE.LineBasicMaterial;
      }
      const edges: EdgeRecord[] = [];
      for (const c of ALL_CONCEPTS) {
        for (const prereq of c.prerequisites) {
          const pA = positions[prereq];
          const pB = positions[c.id];
          if (!pA || !pB) continue;
          const mid = pA.clone().lerp(pB, 0.5);
          mid.y += 0.75;
          const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
          const pts = curve.getPoints(20);
          const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
          const lineMat = new THREE.LineBasicMaterial({
            color: 0x64748b,
            transparent: true,
            opacity: 0.22,
          });
          const line = new THREE.Line(lineGeo, lineMat);
          scene.add(line);
          disposableGeos.push(lineGeo);
          disposableMats.push(lineMat);
          edges.push({ from: prereq, to: c.id, line, mat: lineMat });
        }
      }

      // Raycasting & click-vs-drag detection
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      let downX = 0;
      let downY = 0;
      let lastClickTime = 0;
      let lastClickId: string | null = null;

      const updatePointer = (e: PointerEvent) => {
        const rect = renderer!.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      };

      const onPointerDown = (e: PointerEvent) => {
        downX = e.clientX;
        downY = e.clientY;
        flyTargetRef.current = null; // user took manual camera control
      };

      const onPointerMove = (e: PointerEvent) => {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        const hitId = hits.length > 0 ? (hits[0].object.userData.conceptId as string) : null;
        setHoveredId((prev) => {
          if (prev !== hitId && hitId) soundEngine.playHover();
          return hitId;
        });
        if (renderer) {
          renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (dist >= 6) return; // orbit drag, not a click
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickables, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.conceptId as string;
          soundEngine.playClick();
          const now = Date.now();
          if (lastClickId === hitId && now - lastClickTime < 380) {
            onOpenStudio(hitId);
          } else {
            onSelectConcept(hitId);
          }
          lastClickId = hitId;
          lastClickTime = now;
        }
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      renderer.domElement.addEventListener('pointermove', onPointerMove);
      renderer.domElement.addEventListener('pointerup', onPointerUp);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const observer = new ResizeObserver(handleResize);
      observer.observe(container);

      const clock = new THREE.Clock();
      const projVec = new THREE.Vector3();
      let frameCount = 0;

      const animate = () => {
        const t = clock.getElapsedTime();
        const st = stateRef.current;
        const activeId = st.hoveredId ?? st.selectedId;
        const ancestors = activeId ? getAncestors(activeId) : null;
        const descendants = activeId ? getDescendants(activeId) : null;

        // Smooth camera fly-to
        if (flyTargetRef.current && controls) {
          camera.position.lerp(flyTargetRef.current.pos, 0.06);
          controls.target.lerp(flyTargetRef.current.lookAt, 0.08);
          if (camera.position.distanceTo(flyTargetRef.current.pos) < 0.25) {
            flyTargetRef.current = null;
          }
        }

        // Update node crystals
        for (const c of ALL_CONCEPTS) {
          const mesh = nodeMeshes[c.id];
          const mat = mesh.material as THREE.MeshStandardMaterial;
          const halo = haloMeshes[c.id];
          const haloMat = halo.material as THREE.MeshBasicMaterial;

          mesh.rotation.y = t * 0.4 + c.gradeOrder * 0.2;
          halo.rotation.z = t * 0.6;

          const stars = st.starsByConcept[c.id] ?? 0;
          const isSelected = c.id === st.selectedId;
          const isHovered = c.id === st.hoveredId;
          const isAncestor = ancestors?.has(c.id) ?? false;
          const isDescendant = descendants?.has(c.id) ?? false;

          const matchesFilter =
            (st.focusRealm === 'all' || c.realmId === st.focusRealm) &&
            (st.strandFilter === 'all' || c.strand === st.strandFilter);

          let scale = 1.0;
          let opacity = matchesFilter ? 0.94 : 0.22;
          let emissiveIntensity = stars > 0 ? 0.65 : 0.32;

          if (activeId) {
            if (isSelected || isHovered) {
              scale = 1.55 + Math.sin(t * 4) * 0.08;
              opacity = 1.0;
              emissiveIntensity = 1.2;
            } else if (isAncestor || isDescendant) {
              scale = st.tracePathActive ? 1.25 : 1.15;
              opacity = 1.0;
              emissiveIntensity = 0.85;
            } else {
              scale = 0.82;
              opacity = st.tracePathActive ? 0.14 : 0.28;
              emissiveIntensity = 0.15;
            }
          }

          mesh.scale.setScalar(scale);
          mat.opacity = opacity;
          mat.emissiveIntensity = emissiveIntensity;

          if (isAncestor) {
            mat.emissive.setHex(0x38bdf8);
          } else if (isDescendant) {
            mat.emissive.setHex(0xf5b749);
          } else {
            mat.emissive.set(REALMS[c.realmId].color);
          }

          haloMat.opacity = stars > 0 || isSelected ? 0.85 : 0;
          halo.scale.setScalar(scale);
        }

        // Update edges
        for (const edge of edges) {
          if (!activeId) {
            const realmMatch =
              st.focusRealm === 'all' ||
              CONCEPT_MAP[edge.to]?.realmId === st.focusRealm ||
              CONCEPT_MAP[edge.from]?.realmId === st.focusRealm;
            edge.mat.color.setHex(0x64748b);
            edge.mat.opacity = realmMatch ? 0.24 : 0.06;
          } else {
            const onAncestorChain =
              (ancestors?.has(edge.from) || edge.from === activeId) &&
              (ancestors?.has(edge.to) || edge.to === activeId) &&
              (edge.to === activeId || ancestors?.has(edge.to));
            const onDescendantChain =
              (descendants?.has(edge.to) || edge.to === activeId) &&
              (descendants?.has(edge.from) || edge.from === activeId) &&
              (edge.from === activeId || descendants?.has(edge.from));

            if (onAncestorChain) {
              edge.mat.color.setHex(0x38bdf8);
              edge.mat.opacity = 0.92;
            } else if (onDescendantChain) {
              edge.mat.color.setHex(0xf5b749);
              edge.mat.opacity = 0.92;
            } else {
              edge.mat.color.setHex(0x334155);
              edge.mat.opacity = 0.06;
            }
          }
        }

        controls?.update();
        renderer?.render(scene, camera);

        // Throttle React label projection every 2 frames for silky performance
        frameCount++;
        if (frameCount % 2 === 0 && container) {
          const w = container.clientWidth;
          const h = container.clientHeight;
          const nextLabels: ProjectedLabel[] = [];
          const targets = new Set<string>();
          if (st.selectedId) targets.add(st.selectedId);
          if (st.hoveredId) targets.add(st.hoveredId);

          for (const id of targets) {
            const c = CONCEPT_MAP[id];
            const pos = positions[id];
            if (!c || !pos) continue;
            projVec.copy(pos).project(camera);
            if (projVec.z < 1) {
              nextLabels.push({
                id,
                x: (projVec.x * 0.5 + 0.5) * w,
                y: (-projVec.y * 0.5 + 0.5) * h,
                title: c.title,
                grade: c.gradeLabel,
                color: REALMS[c.realmId].color,
                kind: id === st.hoveredId ? 'hovered' : 'selected',
              });
            }
          }
          setLabels(nextLabels);
        }

        rafId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        renderer?.domElement.removeEventListener('pointerdown', onPointerDown);
        renderer?.domElement.removeEventListener('pointermove', onPointerMove);
        renderer?.domElement.removeEventListener('pointerup', onPointerUp);
        controls?.dispose();
        disposableGeos.forEach((g) => g.dispose());
        disposableMats.forEach((m) => m.dispose());
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      setWebglError(true);
      return undefined;
    }
  }, [positions, onSelectConcept, onOpenStudio]);

  if (webglError) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 p-8 text-center">
        <div>
          <p className="font-display text-lg font-semibold text-amber-200">
            3D WebGL Unavailable in This Browser Context
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Switch to the <strong className="text-sky-300">2D Dependency Map</strong> in the top bar
            to explore all 42 concepts and prerequisite paths!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-full w-full select-none overflow-hidden">
      {/* Projected crisp HTML tooltips for hovered / selected nodes */}
      {labels.map((lbl) => (
        <div
          key={lbl.id}
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full pb-4"
          style={{ left: lbl.x, top: lbl.y }}
        >
          <div
            className="glass-panel whitespace-nowrap rounded-xl px-3 py-1.5 shadow-xl"
            style={{ borderColor: `${lbl.color}80` }}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: lbl.color }}
              />
              <span className="font-display text-xs font-bold text-white">{lbl.title}</span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                {lbl.grade}
              </span>
            </div>
          </div>
        </div>
      ))}

      {/* Legend Overlay */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/75 px-3.5 py-2 text-[11px] text-slate-300 backdrop-blur-md">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
          Builds From (Prerequisites)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          Unlocks Next (Future Math)
        </span>
        <span className="hidden text-slate-500 sm:inline">
          Drag to orbit · Scroll to zoom · Click crystal to inspect · Double-click to enter
        </span>
      </div>
    </div>
  );
};
