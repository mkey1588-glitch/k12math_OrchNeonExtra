import React, { useMemo, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { ALL_CONCEPTS, CONCEPT_MAP, getAncestors, getDescendants } from '../../data/curriculumGraph';
import { REALMS, STRAND_META } from '../../data/realms';
import { MathStrand, RealmId } from '../../types/curriculum';
import { useGameStore } from '../../state/gameStore';
import { soundEngine } from '../../audio/soundEngine';

interface DependencyMap2DProps {
  selectedId: string | null;
  focusRealm: RealmId | 'all';
  strandFilter: MathStrand | 'all';
  tracePathActive: boolean;
  starsByConcept: Record<string, number>;
  onSelectConcept: (id: string) => void;
  onOpenStudio: (id: string) => void;
}

const NODE_W = 148;
const NODE_H = 56;
const COL_STEP = 188;
const ROW_STEP = 128;
const PAD_X = 95;
const PAD_Y = 92;

export const DependencyMap2D: React.FC<DependencyMap2DProps> = ({
  selectedId,
  focusRealm,
  strandFilter,
  tracePathActive,
  starsByConcept,
  onSelectConcept,
  onOpenStudio,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const { conceptRecords } = useGameStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.76);
  const [pan, setPan] = useState({ x: 16, y: 20 });
  const dragRef = useRef<{ active: boolean; startX: number; startY: number; origX: number; origY: number }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const coords = useMemo(() => {
    const map: Record<string, { x: number; y: number }> = {};
    for (const c of ALL_CONCEPTS) {
      map[c.id] = {
        x: PAD_X + c.mapCoord.col * COL_STEP,
        y: PAD_Y + c.mapCoord.row * ROW_STEP,
      };
    }
    return map;
  }, []);

  const totalWidth = PAD_X * 2 + 15 * COL_STEP + NODE_W;

  const activeId = hoveredId ?? selectedId;
  const ancestors = useMemo(() => (activeId ? getAncestors(activeId) : null), [activeId]);
  const descendants = useMemo(() => (activeId ? getDescendants(activeId) : null), [activeId]);

  const strandRows: MathStrand[] = [
    'number-operations',
    'algebra-functions',
    'geometry-spatial',
    'data-probability',
  ];

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.08 : -0.08;
    setZoom((z) => Math.min(1.4, Math.max(0.42, Number((z + delta).toFixed(2)))));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('[data-node-id]')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    setPan({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#060A13] select-none"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Zoom controls */}
      <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/85 p-1.5 text-xs backdrop-blur-md">
        <button
          onClick={() => setZoom((z) => Math.max(0.42, Number((z - 0.12).toFixed(2))))}
          className="rounded-lg px-2.5 py-1 font-mono font-bold text-slate-300 hover:bg-slate-800"
        >
          −
        </button>
        <span className="px-2 font-mono text-slate-400">{Math.round(zoom * 100)}%</span>
        <button
          onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.12).toFixed(2))))}
          className="rounded-lg px-2.5 py-1 font-mono font-bold text-slate-300 hover:bg-slate-800"
        >
          +
        </button>
        <button
          onClick={() => {
            setZoom(0.76);
            setPan({ x: 16, y: 20 });
          }}
          className="rounded-lg px-2.5 py-1 text-slate-300 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>

      {/* Legend */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/80 px-3.5 py-2 text-[11px] text-slate-300 backdrop-blur-md">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
          Prerequisite Path
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          Downstream Unlocks
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-fuchsia-400" />
          Cross-Domain Bridge
        </span>
        <span className="hidden text-slate-500 sm:inline">Drag canvas to pan · Scroll to zoom</span>
      </div>

      <svg
        ref={svgRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      >
        <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
          {/* Strand Swimlanes */}
          {strandRows.map((strand, rIdx) => {
            const y = PAD_Y + rIdx * ROW_STEP - 24;
            return (
              <g key={strand}>
                <rect
                  x={14}
                  y={y}
                  width={totalWidth - 36}
                  height={NODE_H + 48}
                  rx={18}
                  fill="rgba(15, 23, 42, 0.42)"
                  stroke="rgba(148, 163, 184, 0.08)"
                />
                <text
                  x={28}
                  y={y + 22}
                  fill={STRAND_META[strand].color}
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="0.06em"
                >
                  {STRAND_META[strand].name.toUpperCase()}
                </text>
              </g>
            );
          })}

          {/* Grade Column Markers */}
          {[
            { col: 0, label: 'K' },
            { col: 2, label: 'G1–2' },
            { col: 4, label: 'G3' },
            { col: 6, label: 'G4–5' },
            { col: 8, label: 'G6' },
            { col: 9, label: 'G7' },
            { col: 10, label: 'G8' },
            { col: 11, label: 'G9' },
            { col: 12, label: 'G10' },
            { col: 13, label: 'G11' },
            { col: 14, label: 'G11–12' },
            { col: 15, label: 'G12' },
          ].map((g) => (
            <text
              key={g.col}
              x={PAD_X + g.col * COL_STEP + NODE_W / 2}
              y={36}
              textAnchor="middle"
              fill="#64748b"
              fontSize="12"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {g.label}
            </text>
          ))}

          {/* Prerequisite Dependency Curves */}
          {ALL_CONCEPTS.map((c) =>
            c.prerequisites.map((prereqId) => {
              const p1 = coords[prereqId];
              const p2 = coords[c.id];
              if (!p1 || !p2) return null;
              const x1 = p1.x + NODE_W;
              const y1 = p1.y + NODE_H / 2;
              const x2 = p2.x;
              const y2 = p2.y + NODE_H / 2;
              const dx = Math.max(45, Math.abs(x2 - x1) * 0.45);
              const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              let stroke = 'rgba(148, 163, 184, 0.2)';
              let width = 1.6;
              if (activeId) {
                const isAncEdge =
                  (ancestors?.has(prereqId) || prereqId === activeId) &&
                  (ancestors?.has(c.id) || c.id === activeId) &&
                  (c.id === activeId || ancestors?.has(c.id));
                const isDescEdge =
                  (descendants?.has(c.id) || c.id === activeId) &&
                  (descendants?.has(prereqId) || prereqId === activeId) &&
                  (prereqId === activeId || descendants?.has(prereqId));

                if (isAncEdge) {
                  stroke = '#38BDF8';
                  width = 2.8;
                } else if (isDescEdge) {
                  stroke = '#F5B749';
                  width = 2.8;
                } else {
                  stroke = 'rgba(148, 163, 184, 0.06)';
                  width = 1.2;
                }
              }

              return (
                <path
                  key={`${prereqId}->${c.id}`}
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={width}
                />
              );
            })
          )}

          {/* Cross-Domain Bridges when a node is active */}
          {activeId &&
            CONCEPT_MAP[activeId]?.crossLinks.map((link) => {
              const p1 = coords[activeId];
              const p2 = coords[link.targetId];
              if (!p1 || !p2) return null;
              const x1 = p1.x + NODE_W / 2;
              const y1 = p1.y + NODE_H / 2;
              const x2 = p2.x + NODE_W / 2;
              const y2 = p2.y + NODE_H / 2;
              const mx = (x1 + x2) / 2;
              const my = Math.min(y1, y2) - 55;
              return (
                <path
                  key={`bridge-${activeId}-${link.targetId}`}
                  d={`M ${x1} ${y1} Q ${mx} ${my}, ${x2} ${y2}`}
                  fill="none"
                  stroke="#F472B6"
                  strokeWidth={2.2}
                  strokeDasharray="6 5"
                />
              );
            })}

          {/* Concept Nodes */}
          {ALL_CONCEPTS.map((c) => {
            const pos = coords[c.id];
            const realm = REALMS[c.realmId];
            const record = conceptRecords[c.id];
            const stars = Math.max(starsByConcept[c.id] ?? 0, record?.practiceStars ?? 0);
            const evStatus = record?.evidenceStatus ?? (stars > 0 ? 'legacy_practice' : 'none');
            const isSelected = c.id === selectedId;
            const isHovered = c.id === hoveredId;
            const isAnc = ancestors?.has(c.id) ?? false;
            const isDesc = descendants?.has(c.id) ?? false;
            const isCross =
              activeId &&
              CONCEPT_MAP[activeId]?.crossLinks.some((l) => l.targetId === c.id);

            const matchesFilter =
              (focusRealm === 'all' || c.realmId === focusRealm) &&
              (strandFilter === 'all' || c.strand === strandFilter);

            let opacity = matchesFilter ? 1 : 0.25;
            if (activeId && !isSelected && !isHovered && !isAnc && !isDesc && !isCross) {
              opacity = tracePathActive ? 0.16 : 0.35;
            }

            const borderColor = isSelected || isHovered
              ? '#FFFFFF'
              : isAnc
                ? '#38BDF8'
                : isDesc
                  ? '#F5B749'
                  : isCross
                    ? '#F472B6'
                    : `${realm.color}75`;

            return (
              <g
                key={c.id}
                data-node-id={c.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                opacity={opacity}
                role="button"
                tabIndex={0}
                aria-label={`${c.title} (${c.gradeLabel})`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => {
                  setHoveredId(c.id);
                  soundEngine.playHover();
                }}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectConcept(c.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    soundEngine.playClick();
                    onSelectConcept(c.id);
                  }
                }}
                onDoubleClick={() => onOpenStudio(c.id)}
              >
                <rect
                  width={NODE_W}
                  height={NODE_H}
                  rx={12}
                  fill="rgba(14, 21, 38, 0.92)"
                  stroke={borderColor}
                  strokeWidth={isSelected || isHovered ? 2.5 : 1.5}
                />
                {/* Left Realm Accent Bar */}
                <rect
                  x={0}
                  y={6}
                  width={4}
                  height={NODE_H - 12}
                  rx={2}
                  fill={realm.color}
                />
                <text
                  x={12}
                  y={20}
                  fill="#94A3B8"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {c.gradeLabel}
                </text>
                <text
                  x={12}
                  y={39}
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {c.shortTitle}
                </text>

                {/* Practice Stars & Independent Evidence Badge */}
                {stars > 0 && (
                  <g transform={`translate(${NODE_W - 22}, 10)`}>
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <text
                      x={-16}
                      y={11}
                      fill={evStatus === 'independent' ? '#34D399' : '#FCD34D'}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {evStatus === 'independent' ? `${stars}★✓` : `${stars}★`}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
