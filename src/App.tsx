import React, { useState } from 'react';
import { GameStoreProvider, useGameStore } from './state/gameStore';
import { COGNITIVE_STAGES } from './data/realms';
import { ALL_CONCEPTS } from './data/curriculumGraph';
import { CognitiveStageId, RealmId } from './types/curriculum';
import { TopHud } from './components/common/TopHud';
import { ParticleOverlay } from './components/common/ParticleOverlay';
import { TitlePortal } from './components/portal/TitlePortal';
import { AtlasView } from './components/atlas/AtlasView';
import { ConceptStudio } from './components/studio/ConceptStudio';

const AxiomaShell: React.FC = () => {
  const { setCognitiveDepth } = useGameStore();
  const [screen, setScreen] = useState<'portal' | 'atlas' | 'studio'>('portal');
  const [atlasMode, setAtlasMode] = useState<'3d' | '2d'>('3d');
  const [initialRealm, setInitialRealm] = useState<RealmId | 'all'>('all');
  const [selectedConceptId, setSelectedConceptId] = useState<string>('k-counting');

  const handleEnterAtlas = (stageId?: CognitiveStageId) => {
    if (stageId) {
      const stage = COGNITIVE_STAGES[stageId];
      setCognitiveDepth(stage.defaultDepth);
      setInitialRealm(stage.defaultRealm);
      const first = ALL_CONCEPTS.find((c) => c.realmId === stage.defaultRealm);
      if (first) setSelectedConceptId(first.id);
    } else {
      setInitialRealm('all');
    }
    setScreen('atlas');
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100">
      <ParticleOverlay />
      <TopHud
        screen={screen}
        atlasMode={atlasMode}
        onChangeAtlasMode={setAtlasMode}
        onGoPortal={() => setScreen('portal')}
        onGoAtlas={() => setScreen('atlas')}
      />

      {screen === 'portal' && <TitlePortal onEnterAtlas={handleEnterAtlas} />}

      {screen === 'atlas' && (
        <AtlasView
          atlasMode={atlasMode}
          initialRealm={initialRealm}
          selectedId={selectedConceptId}
          onSelectConcept={setSelectedConceptId}
          onOpenStudio={(id) => {
            setSelectedConceptId(id);
            setScreen('studio');
          }}
        />
      )}

      {screen === 'studio' && (
        <ConceptStudio
          conceptId={selectedConceptId}
          onBackToAtlas={() => setScreen('atlas')}
          onSelectConcept={(id) => setSelectedConceptId(id)}
        />
      )}
    </div>
  );
};

export function App() {
  return (
    <GameStoreProvider>
      <AxiomaShell />
    </GameStoreProvider>
  );
}

export default App;
