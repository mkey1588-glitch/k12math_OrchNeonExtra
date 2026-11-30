import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FlaskConical,
  GitBranch,
  Star,
  Swords,
} from 'lucide-react';
import { CONCEPT_MAP } from '../../data/curriculumGraph';
import { REALMS } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { ApproachesPanel } from './ApproachesPanel';
import { LabHost } from '../labs/LabHost';
import { TrialArena } from './TrialArena';
import { ConnectionsPanel } from './ConnectionsPanel';
import { soundEngine } from '../../audio/soundEngine';
import { triggerBurst } from '../common/ParticleOverlay';
import { EvidenceBadge } from '../common/EvidenceBadge';

type StudioTab = 'approaches' | 'lab' | 'trial' | 'connections';

interface ConceptStudioProps {
  conceptId: string;
  onBackToAtlas: () => void;
  onSelectConcept: (id: string) => void;
}

export const ConceptStudio: React.FC<ConceptStudioProps> = ({
  conceptId,
  onBackToAtlas,
  onSelectConcept,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('approaches');
  const { starsByConcept, completedQuests, completeQuest, getConceptRecord } = useGameStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [conceptId]);

  const concept = CONCEPT_MAP[conceptId];
  if (!concept) return null;

  const realm = REALMS[concept.realmId];
  const record = getConceptRecord(concept.id);
  const stars = Math.max(starsByConcept[concept.id] ?? 0, record.practiceStars);

  const handleCompleteQuest = (questId: string) => {
    const q = concept.discoveryQuests.find((item) => item.id === questId);
    if (!q) return;
    if (completedQuests[questId]) return;
    const newly = completeQuest(questId, q.xpReward);
    if (newly) {
      soundEngine.playQuestComplete();
      triggerBurst(realm.color, 34);
    }
  };

  const tabs: { id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'approaches', label: 'Stories & Approaches', icon: BookOpen },
    { id: 'lab', label: 'Interactive Lab / 3D', icon: FlaskConical },
    { id: 'trial', label: 'Trial Arena', icon: Swords },
    { id: 'connections', label: 'Knowledge Web', icon: GitBranch },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
      {/* Top Studio Header */}
      <div className="glass-panel mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              onBackToAtlas();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Atlas
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                style={{ backgroundColor: `${realm.color}22`, color: realm.color }}
              >
                {realm.name}
              </span>
              <span className="font-mono text-xs font-bold text-slate-400">
                {concept.gradeLabel}
              </span>
            </div>
            <h1 className="mt-0.5 font-display text-xl font-bold text-white sm:text-2xl">
              {concept.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <EvidenceBadge status={record.evidenceStatus} showUnattempted />
          <div
            className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-1.5"
            title={`Practice Stars: ${stars} / 3`}
          >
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
      </div>

      {/* Studio Tabs */}
      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Concept Studio sections">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id);
              }}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-display text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                active
                  ? 'border-amber-400/60 bg-amber-400/15 text-amber-100 shadow-lg shadow-amber-500/10'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-pop-in">
        {activeTab === 'approaches' && (
          <ApproachesPanel
            concept={concept}
            onGoToLab={() => setActiveTab('lab')}
          />
        )}

        {activeTab === 'lab' && (
          <LabHost
            concept={concept}
            completedQuests={completedQuests}
            onCompleteQuest={handleCompleteQuest}
          />
        )}

        {activeTab === 'trial' && (
          <TrialArena
            concept={concept}
            onSelectConcept={(id) => {
              onSelectConcept(id);
              setActiveTab('approaches');
            }}
          />
        )}

        {activeTab === 'connections' && (
          <ConnectionsPanel
            concept={concept}
            onSelectConcept={(id) => {
              onSelectConcept(id);
              setActiveTab('approaches');
            }}
          />
        )}
      </div>
    </div>
  );
};
