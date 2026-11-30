import React from 'react';
import { Award, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { EvidenceStatus } from '../../types/curriculum';

interface EvidenceBadgeProps {
  status: EvidenceStatus;
  compact?: boolean;
  showUnattempted?: boolean;
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({
  status,
  compact = false,
  showUnattempted = false,
}) => {
  if (status === 'none' && !showUnattempted) return null;

  if (status === 'independent') {
    return (
      <span
        data-testid="evidence-badge"
        data-status="independent"
        className={`inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-emerald-500/15 font-semibold text-emerald-200 ${
          compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <CheckCircle2 className={compact ? 'h-3 w-3 text-emerald-400' : 'h-3.5 w-3.5 text-emerald-400'} />
        Independent Evidence
      </span>
    );
  }

  if (status === 'legacy_practice') {
    return (
      <span
        data-testid="evidence-badge"
        data-status="legacy_practice"
        className={`inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 font-semibold text-amber-200 ${
          compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <Clock className={compact ? 'h-3 w-3 text-amber-300' : 'h-3.5 w-3.5 text-amber-300'} />
        Prior Practice
      </span>
    );
  }

  if (status === 'practice') {
    return (
      <span
        data-testid="evidence-badge"
        data-status="practice"
        className={`inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-500/15 font-semibold text-sky-200 ${
          compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
        }`}
      >
        <Award className={compact ? 'h-3 w-3 text-sky-300' : 'h-3.5 w-3.5 text-sky-300'} />
        Practice
      </span>
    );
  }

  return (
    <span
      data-testid="evidence-badge"
      data-status="none"
      className={`inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 font-semibold text-slate-400 ${
        compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
      }`}
    >
      <Sparkles className={compact ? 'h-3 w-3 text-slate-500' : 'h-3.5 w-3.5 text-slate-500'} />
      Unattempted
    </span>
  );
};
