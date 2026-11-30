import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  GitBranch,
  Lock,
  Route,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  ALL_CONCEPTS,
  CONCEPT_MAP,
  LEADS_TO_MAP,
  getAncestors,
  getShortestLearningPath,
} from '../../data/curriculumGraph';
import { COGNITIVE_STAGES, REALMS, REALM_ORDER, STRAND_META } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { MathStrand, RealmId } from '../../types/curriculum';
import { Orrery3DCanvas } from './Orrery3DCanvas';
import { DependencyMap2D } from './DependencyMap2D';
import { EvidenceBadge } from '../common/EvidenceBadge';
import { soundEngine } from '../../audio/soundEngine';

interface AtlasViewProps {
  atlasMode: '3d' | '2d';
  initialRealm?: RealmId | 'all';
  selectedId: string;
  onSelectConcept: (id: string) => void;
  onOpenStudio: (id: string) => void;
}

export const AtlasView: React.FC<AtlasViewProps> = ({
  atlasMode,
  initialRealm = 'all',
  selectedId,
  onSelectConcept,
  onOpenStudio,
}) => {
  const { starsByConcept, isNodeUnlocked, isPrereqReady, getConceptRecord } = useGameStore();
  const [focusRealm, setFocusRealm] = useState<RealmId | 'all'>(initialRealm);
  const [strandFilter, setStrandFilter] = useState<MathStrand | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [tracePathActive, setTracePathActive] = useState(false);

  const selected = CONCEPT_MAP[selectedId] ?? ALL_CONCEPTS[0];
  const realm = REALMS[selected.realmId];
  const stage = COGNITIVE_STAGES[selected.stageId];
  const selectedRecord = getConceptRecord(selected.id);
  const stars = Math.max(starsByConcept[selected.id] ?? 0, selectedRecord.practiceStars);
  const unlocked = isNodeUnlocked(selected.id);
  const prereqReady = isPrereqReady(selected.id);
  const downstreamIds = LEADS_TO_MAP[selected.id] ?? [];
  const learningPath = useMemo(() => getShortestLearningPath(selected.id), [selected.id]);
  const ancestorCount = useMemo(() => getAncestors(selected.id).size, [selected.id]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_CONCEPTS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.shortTitle.toLowerCase().includes(q) ||
        c.gradeLabel.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  return (
    <div className="flex h-[calc(100vh-58px)] flex-col overflow-hidden">
      {/* Filter & Search Toolbar */}
      <div className="relative z-30 border-b border-slate-800/80 bg-[#0A101E]/90 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2.5">
          {/* Realm Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                soundEngine.playClick();
                setFocusRealm('all');
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                focusRealm === 'all'
                  ? 'bg-white/15 text-white ring-1 ring-white/30'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              All K–12
            </button>
            {REALM_ORDER.map((rId) => {
              const r = REALMS[rId];
              const active = focusRealm === rId;
              return (
                <button
                  key={rId}
                  onClick={() => {
                    soundEngine.playClick();
                    setFocusRealm(rId);
                    const firstInRealm = ALL_CONCEPTS.find((c) => c.realmId === rId);
                    if (firstInRealm) onSelectConcept(firstInRealm.id);
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active ? 'text-white ring-1' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                  style={
                    active
                      ? { backgroundColor: `${r.color}25`, borderColor: r.color }
                      : undefined
                  }
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: r.color }}
                  />
                  <span className="hidden md:inline">{r.name}</span>
                  <span className="font-mono text-[10px] opacity-75">{r.grades.replace('Grades ', '')}</span>
                </button>
              );
            })}
          </div>

          {/* Search + Strand + Trace Path */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={strandFilter}
              onChange={(e) => setStrandFilter(e.target.value as MathStrand | 'all')}
              aria-label="Filter by math strand"
              className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 outline-none focus:border-sky-400"
            >
              <option value="all">All Strands</option>
              {Object.entries(STRAND_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.name}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                soundEngine.playClick();
                setTracePathActive((v) => !v);
              }}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                tracePathActive
                  ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50'
                  : 'border border-slate-700/80 bg-slate-900 text-slate-300 hover:border-slate-600'
              }`}
            >
              <Route className="h-3.5 w-3.5" />
              Trace Path ({learningPath.length})
            </button>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                aria-label="Search concepts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find concept (e.g. Conics, Pi)..."
                className="w-44 rounded-lg border border-slate-700/80 bg-slate-900 py-1.5 pr-7 pl-8 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-amber-400 sm:w-52"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {searchResults.length > 0 && (
                <div className="glass-panel absolute left-0 z-50 mt-1.5 w-[min(18rem,calc(100vw-2rem))] rounded-xl p-1.5 shadow-2xl sm:left-auto sm:right-0 sm:w-72">
                  {searchResults.map((res) => (
                    <button
                      key={res.id}
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectConcept(res.id);
                        setFocusRealm('all');
                        setSearchQuery('');
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-white/10"
                    >
                      <span className="font-semibold text-white">{res.title}</span>
                      <span
                        className="rounded px-1.5 py-0.5 font-mono text-[10px]"
                        style={{
                          backgroundColor: `${REALMS[res.realmId].color}22`,
                          color: REALMS[res.realmId].color,
                        }}
                      >
                        {res.gradeLabel}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Canvas + Right Inspector Drawer */}
      <div className="relative flex flex-1 overflow-hidden">
        <div className="relative flex-1 overflow-hidden">
          {atlasMode === '3d' ? (
            <Orrery3DCanvas
              selectedId={selected.id}
              focusRealm={focusRealm}
              strandFilter={strandFilter}
              tracePathActive={tracePathActive}
              starsByConcept={starsByConcept}
              onSelectConcept={onSelectConcept}
              onOpenStudio={onOpenStudio}
            />
          ) : (
            <DependencyMap2D
              selectedId={selected.id}
              focusRealm={focusRealm}
              strandFilter={strandFilter}
              tracePathActive={tracePathActive}
              starsByConcept={starsByConcept}
              onSelectConcept={onSelectConcept}
              onOpenStudio={onOpenStudio}
            />
          )}
        </div>

        {/* Right Concept Inspector Drawer */}
        <aside className="glass-panel z-20 flex w-full max-w-[365px] shrink-0 flex-col overflow-hidden border-l border-slate-800/90 max-md:hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {/* Header Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="rounded-lg px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase"
                style={{ backgroundColor: `${realm.color}22`, color: realm.color }}
              >
                Realm {realm.roman} · {realm.name}
              </span>
              <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs font-semibold text-slate-200">
                {selected.gradeLabel}
              </span>
            </div>

            {/* Title & Tagline */}
            <div>
              <h2 className="font-display text-2xl font-bold leading-tight text-white">
                {selected.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{selected.tagline}</p>
            </div>

            {/* Cognitive Stage + Practice Stars & Evidence */}
            <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Cognitive Stage
                  </div>
                  <div className="text-xs font-bold" style={{ color: stage.accentColor }}>
                    {stage.name} ({stage.grades})
                  </div>
                </div>
                <div className="flex items-center gap-1" title={`Practice Stars: ${stars} of 3`}>
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
                <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Evidence State
                </span>
                <EvidenceBadge status={selectedRecord.evidenceStatus} compact showUnattempted />
              </div>
            </div>

            {/* Real-World Hook */}
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Real-World Anchor
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">{selected.realWorldHook}</p>
            </div>

            {/* Dependency Graph Section */}
            <div className="space-y-3 rounded-xl border border-slate-800/90 bg-slate-900/50 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-sky-300">
                  <GitBranch className="h-3.5 w-3.5" />
                  Built Upon ({selected.prerequisites.length})
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  {ancestorCount} ancestors to K
                </span>
              </div>
              {selected.prerequisites.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Foundation Root — starts your entire K–12 journey!
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {selected.prerequisites.map((pid) => {
                    const p = CONCEPT_MAP[pid];
                    if (!p) return null;
                    const pStars = starsByConcept[pid] ?? 0;
                    return (
                      <button
                        key={pid}
                        onClick={() => {
                          soundEngine.playClick();
                          onSelectConcept(pid);
                        }}
                        className="flex items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-200 transition hover:bg-sky-500/20"
                      >
                        <span>{p.shortTitle}</span>
                        {pStars > 0 && <span className="text-amber-300">★</span>}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="border-t border-slate-800 pt-2.5">
                <div className="mb-1.5 text-xs font-semibold text-amber-300">
                  Unlocks Next ({downstreamIds.length})
                </div>
                {downstreamIds.length === 0 ? (
                  <p className="text-xs text-slate-400">Capstone Summit of the K–12 Atlas!</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {downstreamIds.map((nid) => {
                      const n = CONCEPT_MAP[nid];
                      if (!n) return null;
                      return (
                        <button
                          key={nid}
                          onClick={() => {
                            soundEngine.playClick();
                            onSelectConcept(nid);
                          }}
                          className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 transition hover:bg-amber-500/20"
                        >
                          {n.shortTitle}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="shrink-0 space-y-2 border-t border-slate-800 bg-[#0B1120]/90 px-5 py-3.5">
            {!prereqReady && (
              <div className="flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-[11px] text-amber-200">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {unlocked
                    ? 'Free Roam active (prerequisites recommended first).'
                    : 'Earn 1★ on prerequisites above or enable Free Roam.'}
                </span>
              </div>
            )}
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenStudio(selected.id);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 font-display text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:from-amber-300 hover:to-amber-400"
            >
              Enter Concept Studio
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </aside>

        {/* Mobile Bottom Compact Bar */}
        <div className="glass-panel fixed right-3 bottom-3 left-3 z-30 flex items-center justify-between gap-3 rounded-2xl p-3 md:hidden">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase" style={{ color: realm.color }}>
              <span>{selected.gradeLabel} · {realm.name}</span>
              <EvidenceBadge status={selectedRecord.evidenceStatus} compact />
            </div>
            <div className="truncate font-display text-sm font-bold text-white">
              {selected.title}
            </div>
          </div>
          <button
            onClick={() => onOpenStudio(selected.id)}
            className="shrink-0 rounded-xl bg-amber-400 px-4 py-2 font-display text-xs font-bold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Open Studio →
          </button>
        </div>
      </div>
    </div>
  );
};
