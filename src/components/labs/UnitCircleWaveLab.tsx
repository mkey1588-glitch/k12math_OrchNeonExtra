import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const UnitCircleWaveLab: React.FC<LabComponentProps> = ({
  concept,
  completedQuests,
  onCompleteQuest,
}) => {
  const [deg, setDeg] = useState(45);
  const [amp, setAmp] = useState(1);
  const [freq, setFreq] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setDeg((d) => (d + dt * 55) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  useEffect(() => {
    if (Math.abs(deg - 90) <= 3) onCompleteQuest('g11-uc-q1');
    if (amp === 2 || freq === 2) onCompleteQuest('g11-uc-q2');
  }, [deg, amp, freq, onCompleteQuest]);

  const rad = (deg * Math.PI) / 180;
  const cosV = Math.cos(rad);
  const sinV = Math.sin(rad);

  const cx = 100;
  const cy = 110;
  const rPx = 70;
  const px = cx + cosV * rPx;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-indigo-300 uppercase">
              Ferris Wheel Unit Circle → Live Sine & Cosine Waves
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              <MathTex
                tex={`\\theta = ${Math.round(deg)}^\\circ \\ (\\approx ${(rad / Math.PI).toFixed(2)}\\pi) \\implies (\\cos\\theta, \\sin\\theta) = (${cosV.toFixed(2)}, ${sinV.toFixed(2)})`}
              />
            </h3>
          </div>
          <button
            onClick={() => { soundEngine.playClick(); setPlaying((p) => !p); }}
            className="flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/20 px-3 py-1.5 text-xs font-bold text-indigo-100"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause Wheel' : 'Spin Wheel'}
          </button>
        </div>

        <svg viewBox="0 0 560 220" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
          {/* Unit Circle */}
          <line x1="15" y1={cy} x2="185" y2={cy} stroke="#475569" strokeWidth="1.5" />
          <line x1={cx} y1="20" x2={cx} y2="200" stroke="#475569" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="#818CF8" strokeWidth="2.5" />

          {/* Radius spoke */}
          <line x1={cx} y1={cy} x2={cx + cosV * rPx} y2={cy - sinV * rPx} stroke="#F5B749" strokeWidth="3" />
          {/* Horizontal projection line to wave */}
          <line
            x1={cx + cosV * rPx}
            y1={cy - sinV * rPx}
            x2={220 + (deg / 360) * 310}
            y2={cy - amp * Math.sin(freq * rad) * 42}
            stroke="rgba(245,183,73,0.45)"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          <circle cx={px} cy={cy - sinV * rPx} r="6" fill="#F5B749" />

          {/* Sine & Cosine Waves */}
          <line x1="220" y1={cy} x2="540" y2={cy} stroke="#475569" strokeWidth="1.5" />
          {/* Cosine wave (dim sky) */}
          <path
            d={Array.from({ length: 120 }, (_, i) => {
              const t = (i / 119) * Math.PI * 2;
              const wx = 220 + (i / 119) * 310;
              const wy = cy - amp * Math.cos(freq * t) * 42;
              return `${i === 0 ? 'M' : 'L'} ${wx} ${wy}`;
            }).join(' ')}
            fill="none"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth="2"
          />
          {/* Sine wave (gold) */}
          <path
            d={Array.from({ length: 120 }, (_, i) => {
              const t = (i / 119) * Math.PI * 2;
              const wx = 220 + (i / 119) * 310;
              const wy = cy - amp * Math.sin(freq * t) * 42;
              return `${i === 0 ? 'M' : 'L'} ${wx} ${wy}`;
            }).join(' ')}
            fill="none"
            stroke="#F5B749"
            strokeWidth="3"
          />
          <circle
            cx={220 + (deg / 360) * 310}
            cy={cy - amp * Math.sin(freq * rad) * 42}
            r="6"
            fill="#F5B749"
          />
          <text x="225" y="34" fill="#F5B749" fontSize="10" fontWeight="700">y = {amp} sin({freq}θ)</text>
          <text x="355" y="34" fill="#38BDF8" fontSize="10" fontWeight="700">y = {amp} cos({freq}θ)</text>
        </svg>

        <div className="rounded-xl bg-slate-950/75 p-2.5 text-center text-xs text-slate-300">
          <MathTex
            tex={`\\cos^2(${Math.round(deg)}^\\circ) + \\sin^2(${Math.round(deg)}^\\circ) = ${(cosV * cosV).toFixed(2)} + ${(sinV * sinV).toFixed(2)} = 1.00`}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <div className="grid grid-cols-4 gap-1.5">
            {[0, 90, 180, 270].map((a) => (
              <button
                key={a}
                onClick={() => {
                  soundEngine.playClick();
                  setPlaying(false);
                  setDeg(a);
                }}
                className="rounded-lg border border-slate-700 bg-slate-900 py-1.5 font-mono font-bold text-slate-200 hover:border-indigo-400"
              >
                {a}°
              </button>
            ))}
          </div>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Rotation Angle (θ)</span>
              <span className="font-mono text-amber-300">{Math.round(deg)}°</span>
            </div>
            <input type="range" min={0} max={360} step={5} value={deg} onChange={(e) => { setPlaying(false); setDeg(Number(e.target.value)); }} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Amplitude (A)</span>
              <span className="font-mono text-sky-300">{amp}</span>
            </div>
            <input type="range" min={0.5} max={2} step={0.5} value={amp} onChange={(e) => setAmp(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Frequency (B)</span>
              <span className="font-mono text-indigo-300">{freq}</span>
            </div>
            <input type="range" min={1} max={3} step={1} value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full" />
          </label>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
