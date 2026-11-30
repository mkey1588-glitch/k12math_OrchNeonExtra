import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const ConicSections3D: React.FC<LabComponentProps> = ({
  concept,
  completedQuests,
  onCompleteQuest,
}) => {
  const [tiltDeg, setTiltDeg] = useState(22);
  const [heightOffset, setHeightOffset] = useState(1.1);
  const [webglFallback, setWebglFallback] = useState(false);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const conicMeta = useMemo(() => {
    const rad = (tiltDeg * Math.PI) / 180;
    // Cone half-angle is 45 degrees (slope = 1, sin(45) = sqrt(2)/2)
    const ecc = Math.sin(rad) / Math.SQRT1_2;
    if (tiltDeg <= 2) {
      return {
        name: 'Circle',
        ecc: '0.00',
        color: '#2DD4BF',
        eq: 'x^2 + y^2 = r^2',
        app: 'Planetary circular limit & gears',
      };
    }
    if (tiltDeg < 43) {
      return {
        name: 'Ellipse',
        ecc: ecc.toFixed(2),
        color: '#38BDF8',
        eq: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1',
        app: 'Kepler planetary orbits & whispering galleries',
      };
    }
    if (tiltDeg <= 47) {
      return {
        name: 'Parabola',
        ecc: '1.00',
        color: '#F5B749',
        eq: 'y = ax^2',
        app: 'Radio telescopes, headlights & projectile arcs',
      };
    }
    return {
      name: 'Hyperbola',
      ecc: ecc.toFixed(2),
      color: '#F472B6',
      eq: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
      app: 'Sonic boom cones, GPS hyperbolas & comet flybys',
    };
  }, [tiltDeg]);

  useEffect(() => {
    if (tiltDeg >= 8 && tiltDeg <= 42) onCompleteQuest('g12-conic-q1');
    if (tiltDeg >= 50) onCompleteQuest('g12-conic-q2');
  }, [tiltDeg, onCompleteQuest]);

  const paramsRef = useRef({ tiltDeg, heightOffset });
  paramsRef.current = { tiltDeg, heightOffset };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(5.4, 3.6, 6.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;

      scene.add(new THREE.AmbientLight(0xe2e8f0, 0.9));
      const light = new THREE.DirectionalLight(0xffffff, 1.2);
      light.position.set(6, 10, 8);
      scene.add(light);

      // Double Napped Cone (radius 2.4, height 2.4 each, apex at origin => 45 deg slant)
      const coneHeight = 2.4;
      const coneRadius = 2.4;
      const coneGeo = new THREE.ConeGeometry(coneRadius, coneHeight, 48, 1, true);
      const coneMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        roughness: 0.2,
      });
      const coneWire = new THREE.WireframeGeometry(new THREE.ConeGeometry(coneRadius, coneHeight, 16, 1, true));
      const wireMat = new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.28 });

      const upperCone = new THREE.Mesh(coneGeo, coneMat);
      upperCone.rotation.x = Math.PI;
      upperCone.position.y = coneHeight / 2;
      scene.add(upperCone);

      const upperWire = new THREE.LineSegments(coneWire, wireMat);
      upperWire.rotation.x = Math.PI;
      upperWire.position.y = coneHeight / 2;
      scene.add(upperWire);

      const lowerCone = new THREE.Mesh(coneGeo, coneMat);
      lowerCone.position.y = -coneHeight / 2;
      scene.add(lowerCone);

      const lowerWire = new THREE.LineSegments(coneWire, wireMat);
      lowerWire.position.y = -coneHeight / 2;
      scene.add(lowerWire);

      // Cutting Plane Mesh
      const planeGeo = new THREE.PlaneGeometry(5.6, 5.6);
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0xf5b749,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
      });
      const cuttingPlane = new THREE.Mesh(planeGeo, planeMat);
      cuttingPlane.rotation.x = -Math.PI / 2;
      const planePivot = new THREE.Group();
      planePivot.add(cuttingPlane);
      scene.add(planePivot);

      const curveGroup = new THREE.Group();
      scene.add(curveGroup);

      const handleResize = () => {
        requestAnimationFrame(() => {
          if (!container || !renderer) return;
          const w = Math.max(container.clientWidth, 1);
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
      };
      const observer = new ResizeObserver(handleResize);
      observer.observe(container);

      let lastSig = '';
      const curveResources: { geos: THREE.BufferGeometry[]; mats: THREE.Material[] } = {
        geos: [],
        mats: [],
      };

      const updateIntersection = () => {
        const { tiltDeg: deg, heightOffset: h0 } = paramsRef.current;
        const sig = `${deg}-${h0.toFixed(2)}`;
        if (sig === lastSig) return;
        lastSig = sig;

        // Plane equation: y = tan(tilt) * x + h0
        const rad = (deg * Math.PI) / 180;
        const m = Math.tan(rad);
        planePivot.position.set(0, h0, 0);
        planePivot.rotation.set(0, 0, rad);

        while (curveGroup.children.length > 0) curveGroup.remove(curveGroup.children[0]);
        curveResources.geos.forEach((g) => g.dispose());
        curveResources.mats.forEach((mt) => mt.dispose());
        curveResources.geos = [];
        curveResources.mats = [];

        // On double cone r = |y|, for angle phi in [0, 2pi): x = r cos(phi), z = r sin(phi), y = +-r
        // Plane hits upper cone (y = +r) when r = m * r * cos(phi) + h0 => r = h0 / (1 - m cos(phi))
        // Plane hits lower cone (y = -r) when -r = m * r * cos(phi) + h0 => r = -h0 / (1 + m cos(phi))
        const buildBranch = (sign: 1 | -1, colorHex: number) => {
          const pts: THREE.Vector3[] = [];
          const flushSegment = () => {
            if (pts.length >= 2) {
              const g = new THREE.BufferGeometry().setFromPoints(pts);
              const mt = new THREE.LineBasicMaterial({ color: colorHex });
              curveResources.geos.push(g);
              curveResources.mats.push(mt);
              curveGroup.add(new THREE.Line(g, mt));
            }
            pts.length = 0;
          };

          const steps = 220;
          for (let i = 0; i <= steps; i++) {
            const phi = (i / steps) * Math.PI * 2;
            const denom = sign === 1 ? 1 - m * Math.cos(phi) : -(1 + m * Math.cos(phi));
            if (Math.abs(denom) < 0.04) {
              flushSegment();
              continue;
            }
            const r = h0 / denom;
            if (r > 0 && r <= coneHeight * 1.02) {
              pts.push(new THREE.Vector3(r * Math.cos(phi), sign * r, r * Math.sin(phi)));
            } else {
              flushSegment();
            }
          }
          flushSegment();
        };

        const curveColor =
          deg <= 2 ? 0x2dd4bf : deg < 43 ? 0x38bdf8 : deg <= 47 ? 0xf5b749 : 0xf472b6;
        buildBranch(1, curveColor);
        buildBranch(-1, curveColor);
      };

      const animate = () => {
        updateIntersection();
        controls?.update();
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        controls?.dispose();
        coneGeo.dispose();
        coneMat.dispose();
        coneWire.dispose();
        wireMat.dispose();
        planeGeo.dispose();
        planeMat.dispose();
        curveResources.geos.forEach((g) => g.dispose());
        curveResources.mats.forEach((mt) => mt.dispose());
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      setWebglFallback(true);
      return undefined;
    }
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex min-h-[395px] flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-fuchsia-300 uppercase">
              3D Double-Cone Laser Slicer
            </span>
            <h3 className="font-display text-base font-bold text-white">
              Active Conic: <span style={{ color: conicMeta.color }}>{conicMeta.name}</span>
            </h3>
          </div>
          <div
            className="rounded-xl border px-3 py-1 font-mono text-xs font-bold"
            style={{
              borderColor: `${conicMeta.color}60`,
              backgroundColor: `${conicMeta.color}20`,
              color: conicMeta.color,
            }}
          >
            e = {conicMeta.ecc}
          </div>
        </div>

        <div ref={mountRef} className="relative min-h-[310px] flex-1">
          {webglFallback && (
            <div className="flex h-full items-center justify-center p-6 text-sm text-slate-300">
              WebGL preview unavailable — current conic: {conicMeta.name} (e = {conicMeta.ecc})
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-xs text-slate-300">
          <MathTex tex={conicMeta.eq} />
          <span className="text-slate-400">{conicMeta.app}</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-4 rounded-2xl p-4">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Circle (0°)', deg: 0, h: 1.2 },
              { label: 'Ellipse (25°)', deg: 25, h: 1.1 },
              { label: 'Parabola (45°)', deg: 45, h: 0.9 },
              { label: 'Hyperbola (68°)', deg: 68, h: 0.6 },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  soundEngine.playClick();
                  setTiltDeg(p.deg);
                  setHeightOffset(p.h);
                }}
                className="rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
              >
                {p.label}
              </button>
            ))}
          </div>

          <label className="block space-y-1 text-xs">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Laser Plane Tilt (Cone Wall = 45°)</span>
              <span className="font-mono text-amber-300">{tiltDeg}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={82}
              step={1}
              value={tiltDeg}
              onChange={(e) => setTiltDeg(Number(e.target.value))}
              className="w-full"
            />
          </label>

          <label className="block space-y-1 text-xs">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Vertical Offset (h)</span>
              <span className="font-mono text-sky-300">{heightOffset.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={-1.4}
              max={1.6}
              step={0.1}
              value={heightOffset}
              onChange={(e) => setHeightOffset(Number(e.target.value))}
              className="w-full"
            />
          </label>
        </div>

        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
