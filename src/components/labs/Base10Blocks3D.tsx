import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCcw, Sparkles } from 'lucide-react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const Base10Blocks3D: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  const isCounting = variant === 'counting';
  const isDecimals = variant === 'decimals';
  const isHundreds = variant === 'hundreds';

  const [hundreds, setHundreds] = useState(isDecimals ? 1 : isHundreds ? 1 : 0);
  const [tens, setTens] = useState(isCounting ? 0 : isDecimals ? 2 : 1);
  const [ones, setOnes] = useState(isCounting ? 3 : isDecimals ? 4 : 5);
  const [regroupAnim, setRegroupAnim] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const countsRef = useRef({ hundreds, tens, ones, regroupAnim, isCounting, isDecimals });
  countsRef.current = { hundreds, tens, ones, regroupAnim, isCounting, isDecimals };

  // Quest checks
  useEffect(() => {
    if (isCounting) {
      if (ones === 7) onCompleteQuest('k-counting-q1');
      if (ones >= 14) onCompleteQuest('k-counting-q2');
    } else if (variant === 'tens-ones') {
      if (tens === 3 && ones === 4) onCompleteQuest('k-pv-q2');
    } else if (isHundreds) {
      if (hundreds === 2 && tens === 3 && ones === 5) onCompleteQuest('g2-pv1000-q2');
    } else if (isDecimals) {
      if (hundreds === 1 && tens === 3 && ones === 5) onCompleteQuest('g5-dec-q1');
    }
  }, [hundreds, tens, ones, isCounting, isHundreds, isDecimals, variant, onCompleteQuest]);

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
      camera.position.set(6.5, 6.2, 9.5);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.target.set(0, 0.8, 0);

      scene.add(new THREE.AmbientLight(0xe2e8f0, 0.95));
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
      dirLight.position.set(8, 14, 10);
      scene.add(dirLight);

      const grid = new THREE.GridHelper(14, 14, 0x334155, 0x1e293b);
      scene.add(grid);

      const dynamicGroup = new THREE.Group();
      scene.add(dynamicGroup);

      // Shared geometries & materials
      const oneGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
      const tenGeo = new THREE.BoxGeometry(0.45, 2.4, 0.45);
      const flatGeo = new THREE.BoxGeometry(2.3, 2.3, 0.25);

      const oneMat = new THREE.MeshStandardMaterial({
        color: 0xf5b749,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.25,
        roughness: 0.28,
      });
      const tenMat = new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        emissive: 0x14b8a6,
        emissiveIntensity: 0.25,
        roughness: 0.28,
      });
      const flatMat = new THREE.MeshStandardMaterial({
        color: 0xf27457,
        emissive: 0xea580c,
        emissiveIntensity: 0.25,
        roughness: 0.3,
      });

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

      let lastSignature = '';
      const clock = new THREE.Clock();

      const rebuildBlocks = () => {
        const { hundreds: h, tens: t, ones: o, isCounting: cnt } = countsRef.current;
        const sig = `${h}-${t}-${o}-${cnt}`;
        if (sig === lastSignature) return;
        lastSignature = sig;

        while (dynamicGroup.children.length > 0) {
          dynamicGroup.remove(dynamicGroup.children[0]);
        }

        if (cnt) {
          // Arrange into glowing 10-frame rows of 5
          for (let i = 0; i < o; i++) {
            const frameIdx = Math.floor(i / 10);
            const inFrame = i % 10;
            const row = Math.floor(inFrame / 5);
            const col = inFrame % 5;
            const mesh = new THREE.Mesh(oneGeo, col < 5 && row === 0 ? oneMat : tenMat);
            mesh.position.set(
              -3.2 + col * 0.72 + frameIdx * 4.2,
              0.32 + row * 0.65,
              0
            );
            dynamicGroup.add(mesh);
          }
          return;
        }

        // Hundreds / Whole Slabs on the left
        for (let i = 0; i < h; i++) {
          const mesh = new THREE.Mesh(flatGeo, flatMat);
          mesh.position.set(-3.2, 1.25, -1.4 + i * 0.48);
          dynamicGroup.add(mesh);
        }

        // Tens / Tenth Rods in the middle
        for (let i = 0; i < t; i++) {
          const row = Math.floor(i / 5);
          const col = i % 5;
          const mesh = new THREE.Mesh(tenGeo, tenMat);
          mesh.position.set(-0.6 + col * 0.65, 1.25, -0.6 + row * 0.75);
          dynamicGroup.add(mesh);
        }

        // Ones / Hundredth Cubes on the right
        for (let i = 0; i < o; i++) {
          const stack = Math.floor(i / 10);
          const idx = i % 10;
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const mesh = new THREE.Mesh(oneGeo, oneMat);
          mesh.position.set(2.9 + col * 0.58 + stack * 1.4, 0.28 + row * 0.54, 0);
          dynamicGroup.add(mesh);
        }
      };

      const animate = () => {
        rebuildBlocks();
        const elapsed = clock.getElapsedTime();
        dynamicGroup.position.y = Math.sin(elapsed * 1.8) * 0.04 + (countsRef.current.regroupAnim ? 0.2 : 0);
        controls?.update();
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        controls?.dispose();
        oneGeo.dispose();
        tenGeo.dispose();
        flatGeo.dispose();
        oneMat.dispose();
        tenMat.dispose();
        flatMat.dispose();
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

  const handleRegroupOnes = () => {
    if (ones < 10) return;
    soundEngine.playQuestComplete();
    setRegroupAnim(true);
    setTimeout(() => setRegroupAnim(false), 380);
    setOnes((o) => o - 10);
    setTens((t) => t + 1);
    if (variant === 'tens-ones') onCompleteQuest('k-pv-q1');
    if (isDecimals) onCompleteQuest('g5-dec-q2');
  };

  const handleRegroupTens = () => {
    if (tens < 10) return;
    soundEngine.playQuestComplete();
    setRegroupAnim(true);
    setTimeout(() => setRegroupAnim(false), 380);
    setTens((t) => t - 10);
    setHundreds((h) => h + 1);
    if (isHundreds) onCompleteQuest('g2-pv1000-q1');
  };

  const numericTotal = isDecimals
    ? (hundreds + tens * 0.1 + ones * 0.01).toFixed(2)
    : String(hundreds * 100 + tens * 10 + ones);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      {/* 3D Viewport */}
      <div className="glass-panel relative flex min-h-[380px] flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              3D Base-10 Block Studio
            </span>
            <h3 className="font-display text-base font-bold text-white">
              {isCounting
                ? 'Ten-Frame Cube Counter'
                : isDecimals
                  ? 'Whole (1.0) · Tenths (0.1) · Hundredths (0.01)'
                  : 'Hundreds · Tens · Ones Forge'}
            </h3>
          </div>
          <div className="rounded-xl border border-amber-400/35 bg-amber-400/15 px-3.5 py-1.5 font-mono text-xl font-bold text-amber-200">
            {numericTotal}
          </div>
        </div>

        <div ref={mountRef} className="relative flex-1 min-h-[300px]">
          {webglFallback && (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-300">
              WebGL preview unavailable — current value: <strong className="ml-1">{numericTotal}</strong>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-xs text-slate-300">
          {isCounting ? (
            <MathTex tex={`\\text{Total} = ${ones} = ${Math.floor(ones / 10)}\\text{ tens} + ${ones % 10}\\text{ ones}`} />
          ) : isDecimals ? (
            <MathTex tex={`${numericTotal} = ${hundreds}(1) + ${tens}(0.1) + ${ones}(0.01)`} />
          ) : (
            <MathTex tex={`${numericTotal} = ${hundreds * 100} + ${tens * 10} + ${ones}`} />
          )}
          <span className="text-[11px] text-slate-500">Drag 3D canvas to orbit</span>
        </div>
      </div>

      {/* Controls & Quests */}
      <div className="space-y-4">
        <div className="glass-panel space-y-3.5 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-sm font-bold text-white">Block Controls</h4>
            <button
              onClick={() => {
                soundEngine.playClick();
                setHundreds(0);
                setTens(0);
                setOnes(0);
              }}
              className="flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw className="h-3 w-3" /> Clear
            </button>
          </div>

          {(isHundreds || isDecimals) && (
            <div className="flex items-center justify-between rounded-xl border border-rose-400/25 bg-rose-500/10 p-3">
              <div>
                <div className="text-xs font-bold text-rose-200">
                  {isDecimals ? 'Whole Slabs (1.0)' : 'Hundreds Flats (100)'}
                </div>
                <div className="font-mono text-lg font-bold text-white">{hundreds}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setHundreds((h) => Math.max(0, h - 1));
                  }}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700"
                >
                  −1
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setHundreds((h) => Math.min(6, h + 1));
                  }}
                  className="rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-rose-400"
                >
                  +1
                </button>
              </div>
            </div>
          )}

          {!isCounting && (
            <div className="flex items-center justify-between rounded-xl border border-teal-400/25 bg-teal-500/10 p-3">
              <div>
                <div className="text-xs font-bold text-teal-200">
                  {isDecimals ? 'Tenth Rods (0.1)' : 'Tens Rods (10)'}
                </div>
                <div className="font-mono text-lg font-bold text-white">{tens}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setTens((t) => Math.max(0, t - 1));
                  }}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700"
                >
                  −1
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setTens((t) => Math.min(12, t + 1));
                  }}
                  className="rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-teal-300"
                >
                  +1
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-500/10 p-3">
            <div>
              <div className="text-xs font-bold text-amber-200">
                {isCounting ? 'Star Cubes (1s)' : isDecimals ? 'Hundredth Cubes (0.01)' : 'Ones Cubes (1)'}
              </div>
              <div className="font-mono text-lg font-bold text-white">{ones}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setOnes((o) => Math.max(0, o - 1));
                }}
                className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700"
              >
                −1
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setOnes((o) => Math.min(20, o + 1));
                }}
                className="rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                +1
              </button>
            </div>
          </div>

          {!isCounting && ones >= 10 && (
            <button
              onClick={handleRegroupOnes}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-teal-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition hover:scale-[1.01]"
            >
              <Sparkles className="h-4 w-4" />
              {isDecimals ? 'Regroup 10 Hundredths → 1 Tenth!' : 'Regroup 10 Ones → 1 Ten!'}
            </button>
          )}

          {isHundreds && tens >= 10 && (
            <button
              onClick={handleRegroupTens}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-rose-400 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition hover:scale-[1.01]"
            >
              <Sparkles className="h-4 w-4" />
              Regroup 10 Tens → 1 Hundred!
            </button>
          )}
        </div>

        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
