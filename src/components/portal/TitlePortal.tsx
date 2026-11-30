import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowRight, Brain, Compass, Layers, Sparkles } from 'lucide-react';
import { COGNITIVE_STAGES } from '../../data/realms';
import { CognitiveStageId } from '../../types/curriculum';
import { soundEngine } from '../../audio/soundEngine';

interface TitlePortalProps {
  onEnterAtlas: (stageId?: CognitiveStageId) => void;
}

export const TitlePortal: React.FC<TitlePortalProps> = ({ onEnterAtlas }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        48,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(0, 0.3, 8.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      // Luminous sacred geometry polyhedra
      const icoGeo = new THREE.IcosahedronGeometry(2.15, 0);
      const icoWire = new THREE.WireframeGeometry(icoGeo);
      const icoMat = new THREE.LineBasicMaterial({
        color: 0xf5b749,
        transparent: true,
        opacity: 0.42,
      });
      const icoLines = new THREE.LineSegments(icoWire, icoMat);
      group.add(icoLines);

      const octGeo = new THREE.OctahedronGeometry(1.35, 0);
      const octWire = new THREE.WireframeGeometry(octGeo);
      const octMat = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.55,
      });
      const octLines = new THREE.LineSegments(octWire, octMat);
      group.add(octLines);

      // Astrolabe orbital rings
      const ringGeo1 = new THREE.TorusGeometry(3.2, 0.018, 12, 96);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        transparent: true,
        opacity: 0.35,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI * 0.36;
      ring1.rotation.y = Math.PI * 0.14;
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(3.8, 0.015, 12, 96);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xf472b6,
        transparent: true,
        opacity: 0.28,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI * 0.25;
      ring2.rotation.y = Math.PI * 0.4;
      group.add(ring2);

      // Starlight particles
      const starCount = 320;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        starPos[i * 3] = (Math.random() - 0.5) * 26;
        starPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
        starPos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({
        color: 0xe2e8f0,
        size: 0.055,
        transparent: true,
        opacity: 0.65,
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);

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
      const animate = () => {
        const t = clock.getElapsedTime();
        icoLines.rotation.y = t * 0.16;
        icoLines.rotation.x = t * 0.08;
        octLines.rotation.y = -t * 0.26;
        octLines.rotation.z = t * 0.14;
        ring1.rotation.z = t * 0.12;
        ring2.rotation.z = -t * 0.09;
        stars.rotation.y = t * 0.015;
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        icoGeo.dispose();
        icoWire.dispose();
        icoMat.dispose();
        octGeo.dispose();
        octWire.dispose();
        octMat.dispose();
        ringGeo1.dispose();
        ringMat1.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        starGeo.dispose();
        starMat.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  const stageOrder: CognitiveStageId[] = [
    'early-explorers',
    'concrete-builders',
    'pattern-navigators',
    'abstract-architects',
  ];

  return (
    <div className="relative flex min-h-[calc(100vh-58px)] flex-col justify-center overflow-hidden px-4 py-10 sm:px-8">
      {/* Background Three.js WebGL Portal */}
      <div
        ref={mountRef}
        className="pointer-events-none absolute inset-0 opacity-85"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B14]/40 via-[#070B14]/35 to-[#070B14]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-amber-200 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            42 Interconnected Concepts · 14 Interactive 2D & 3D Studios · Grades K–12
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
            AXIOMA
            <span className="mt-2 block bg-gradient-to-r from-amber-300 via-sky-300 to-fuchsia-300 bg-clip-text text-2xl font-semibold text-transparent sm:text-4xl">
              The Living Atlas of K–12 Mathematics
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Journey from Kindergarten counting cubes to Grade 12 Calculus & 3D Conic Sections.
            Explore every idea through real-life stories, developmental lenses, 3D models,
            hands-on experiments, and a living knowledge constellation.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                soundEngine.playClick();
                onEnterAtlas();
              }}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 px-7 py-3.5 font-display text-base font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:scale-[1.02] hover:from-amber-300 hover:to-amber-400"
            >
              <Compass className="h-5 w-5" />
              Enter the Living Atlas
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* 4 Developmental Stage Quick-Entry Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stageOrder.map((stageId, idx) => {
            const stage = COGNITIVE_STAGES[stageId];
            return (
              <button
                key={stage.id}
                onClick={() => {
                  soundEngine.playClick();
                  onEnterAtlas(stage.id);
                }}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-white/30"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-lg px-2.5 py-1 font-mono text-xs font-bold"
                      style={{
                        backgroundColor: `${stage.accentColor}22`,
                        color: stage.accentColor,
                      }}
                    >
                      {stage.grades}
                    </span>
                    <span className="text-xs font-medium text-slate-500">Stage {idx + 1}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-amber-200">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold tracking-wide text-sky-300/90">
                    {stage.piagetBruner}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {stage.pedagogyNote}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-white">
                  <span>Explore Stage</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Core Pillars Strip */}
        <div className="mt-8 grid gap-3 text-xs text-slate-400 sm:grid-cols-3">
          <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
            <Brain className="h-4 w-4 shrink-0 text-amber-300" />
            <span>3 Developmental Lenses + Story/Visual/Formal depth switch per topic</span>
          </div>
          <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
            <Layers className="h-4 w-4 shrink-0 text-sky-300" />
            <span>14 Animated & 3D WebGL Studios (Base-10, Conics, Balance Scale, Calculus)</span>
          </div>
          <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
            <Compass className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>Complete K–12 Prerequisite DAG & Cross-Domain Idea Bridges</span>
          </div>
        </div>
      </div>
    </div>
  );
};
