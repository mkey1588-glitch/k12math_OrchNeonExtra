import React from 'react';
import { CheckCircle2, Circle, HelpCircle, Sparkles } from 'lucide-react';
import { ConceptNode } from '../../types/curriculum';
import { RichMathText } from '../common/MathTex';

export interface LabComponentProps {
  concept: ConceptNode;
  variant: string;
  completedQuests: Record<string, boolean>;
  onCompleteQuest: (questId: string) => void;
}

export const QuestSidebar: React.FC<{
  concept: ConceptNode;
  completedQuests: Record<string, boolean>;
}> = ({ concept, completedQuests }) => {
  return (
    <div className="space-y-2.5 rounded-2xl border border-amber-400/20 bg-slate-900/75 p-4">
      <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
        <Sparkles className="h-3.5 w-3.5" />
        Discovery Quests (Earn Bonus XP)
      </div>
      <div className="space-y-2">
        {concept.discoveryQuests.map((q) => {
          const done = !!completedQuests[q.id];
          return (
            <div
              key={q.id}
              className={`rounded-xl border p-2.5 transition ${
                done
                  ? 'border-emerald-400/40 bg-emerald-500/10'
                  : 'border-slate-800 bg-slate-950/60'
              }`}
            >
              <div className="flex items-start gap-2">
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-xs font-medium leading-snug ${
                      done ? 'text-emerald-100 line-through opacity-80' : 'text-slate-100'
                    }`}
                  >
                    <RichMathText text={q.prompt} />
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                    <span className="flex items-center gap-1 text-slate-400">
                      <HelpCircle className="h-3 w-3 shrink-0 text-sky-400" />
                      {q.hint}
                    </span>
                    <span className="shrink-0 font-mono font-bold text-amber-300">
                      +{q.xpReward} XP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
