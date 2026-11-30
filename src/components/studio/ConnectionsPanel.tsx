import React, { useMemo } from 'react';
import { ArrowRight, GitBranch, Route, Sparkles, Star } from 'lucide-react';
import { ConceptNode } from '../../types/curriculum';
import {
  CONCEPT_MAP,
  LEADS_TO_MAP,
  getShortestLearningPath,
} from '../../data/curriculumGraph';
import { REALMS } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { RichMathText } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

interface ConnectionsPanelProps {
  concept: ConceptNode;
  onSelectConcept: (id: string) => void;
}

export const ConnectionsPanel: React.FC<ConnectionsPanelProps> = ({
  concept,
  onSelectConcept,
}) => {
  const { starsByConcept } = useGameStore();
  const leadsTo = LEADS_TO_MAP[concept.id] ?? [];
  const fullPath = useMemo(() => getShortestLearningPath(concept.id), [concept.id]);

  return (
    <div className="space-y-6">
      {/* 3-Column Dependency Web */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Left: Prerequisites */}
        <div className="glass-panel space-y-3 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-sky-300 uppercase">
            <GitBranch className="h-4 w-4" />
            Built Upon ({concept.prerequisites.length})
          </div>
          {concept.prerequisites.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">
              Root Axiom! Every mathematical journey in AXIOMA grows from here.
            </div>
          ) : (
            <div className="space-y-2.5">
              {concept.prerequisites.map((pid) => {
                const node = CONCEPT_MAP[pid];
                if (!node) return null;
                const stars = starsByConcept[pid] ?? 0;
                return (
                  <button
                    key={pid}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectConcept(pid);
                    }}
                    className="group flex w-full items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 p-3 text-left transition hover:border-sky-300 hover:bg-sky-500/20"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-bold text-sky-300">
                        {node.gradeLabel} · {REALMS[node.realmId].name}
                      </div>
                      <div className="font-display text-sm font-bold text-white">
                        {node.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {stars > 0 && (
                        <span className="flex items-center gap-0.5 font-mono text-xs text-amber-300">
                          {stars}
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        </span>
                      )}
                      <ArrowRight className="h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Center: Current Node & Path from K */}
        <div className="glass-panel flex flex-col justify-between space-y-4 rounded-2xl border-amber-400/40 p-5">
          <div>
            <div className="text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              Active Concept Hub
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              {concept.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {concept.tagline}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3.5">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase">
              <Route className="h-3.5 w-3.5 text-sky-300" />
              Logical Chain From Kindergarten ({fullPath.length} steps)
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {fullPath.map((id, idx) => {
                const c = CONCEPT_MAP[id];
                if (!c) return null;
                const isSelf = id === concept.id;
                return (
                  <React.Fragment key={id}>
                    <button
                      onClick={() => {
                        if (!isSelf) {
                          soundEngine.playClick();
                          onSelectConcept(id);
                        }
                      }}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                        isSelf
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                      }`}
                    >
                      {c.shortTitle}
                    </button>
                    {idx < fullPath.length - 1 && (
                      <span className="text-slate-600">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Downstream Unlocks */}
        <div className="glass-panel space-y-3 rounded-2xl p-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
            <Sparkles className="h-4 w-4" />
            Unlocks Next ({leadsTo.length})
          </div>
          {leadsTo.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-300">
              You have reached one of the Summit Theorems of K–12 Mathematics! Look at the Cross-Domain Bridges below to see how it ties all the way back to Elementary Geometry.
            </div>
          ) : (
            <div className="space-y-2.5">
              {leadsTo.map((nid) => {
                const node = CONCEPT_MAP[nid];
                if (!node) return null;
                return (
                  <button
                    key={nid}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectConcept(nid);
                    }}
                    className="group flex w-full items-center justify-between rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-left transition hover:border-amber-300 hover:bg-amber-500/20"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-bold text-amber-300">
                        {node.gradeLabel} · {REALMS[node.realmId].name}
                      </div>
                      <div className="font-display text-sm font-bold text-white">
                        {node.title}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-amber-300 transition-transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Cross-Domain Bridges */}
      {concept.crossLinks.length > 0 && (
        <div className="glass-panel rounded-2xl border-fuchsia-400/30 p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-fuchsia-300 uppercase">
            <Sparkles className="h-4 w-4" />
            Surprising Cross-Domain Bridges
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {concept.crossLinks.map((link) => {
              const target = CONCEPT_MAP[link.targetId];
              if (!target) return null;
              return (
                <button
                  key={link.targetId}
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectConcept(link.targetId);
                  }}
                  className="group flex flex-col justify-between rounded-xl border border-fuchsia-400/30 bg-fuchsia-500/10 p-4 text-left transition hover:border-fuchsia-300 hover:bg-fuchsia-500/20"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-fuchsia-200">
                        {target.gradeLabel} · {target.title}
                      </span>
                      <ArrowRight className="h-4 w-4 text-fuchsia-300 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-white">
                      {link.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      <RichMathText text={link.explanation} />
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
