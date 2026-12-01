import { describe, expect, it } from 'vitest';
import {
  ALL_CONCEPTS,
  CONCEPT_MAP,
  getAncestors,
  getDescendants,
  getShortestLearningPath,
  validateCurriculumDAG,
} from '../data/curriculumGraph';
import { REALM_ORDER } from '../data/realms';

describe('AXIOMA K-12 Curriculum DAG', () => {
  it('contains all 42 concepts across all 6 realms and 4 stages', () => {
    expect(ALL_CONCEPTS).toHaveLength(42);
    const realms = new Set(ALL_CONCEPTS.map((c) => c.realmId));
    expect(realms.size).toBe(6);
    for (const r of REALM_ORDER) {
      expect(realms.has(r)).toBe(true);
    }

    const stages = new Set(ALL_CONCEPTS.map((c) => c.stageId));
    expect(stages.size).toBe(4);

    const strands = new Set(ALL_CONCEPTS.map((c) => c.strand));
    expect(strands.size).toBe(4);
  });

  it('forms a valid cycle-free DAG with zero broken references', () => {
    const res = validateCurriculumDAG();
    expect(res.missingReferences).toEqual([]);
    expect(res.selfLoops).toEqual([]);
    expect(res.cycleNodes).toEqual([]);
    expect(res.valid).toBe(true);
    expect(res.topologicalOrder).toHaveLength(42);
  });

  it('traces Calculus Integrals back to Kindergarten Counting', () => {
    const ancestors = getAncestors('g12-integrals');
    expect(ancestors.has('k-counting')).toBe(true);
    expect(ancestors.has('g3-area-perimeter')).toBe(true);
    expect(ancestors.has('g12-derivatives')).toBe(true);

    const path = getShortestLearningPath('g12-integrals');
    expect(path[0]).toBe('k-counting');
    expect(path[path.length - 1]).toBe('g12-integrals');

    const descendantsOfK = getDescendants('k-counting');
    expect(descendantsOfK.size).toBe(41);
  });

  it('every concept has 3 approaches, 3 depth levels, >=2 quests, and >=3 challenges', () => {
    for (const c of ALL_CONCEPTS) {
      expect(c.approaches).toHaveLength(3);
      for (const app of c.approaches) {
        expect(app.summaryByDepth.story.length).toBeGreaterThan(20);
        expect(app.summaryByDepth.visual.length).toBeGreaterThan(20);
        expect(app.summaryByDepth.formal.length).toBeGreaterThan(20);
        expect(app.steps.length).toBeGreaterThanOrEqual(1);
      }
      expect(c.discoveryQuests.length).toBeGreaterThanOrEqual(2);
      expect(c.challenges.length).toBeGreaterThanOrEqual(3);
      for (const ch of c.challenges) {
        if (ch.type === 'scenario-choice') {
          expect(ch.options.length).toBe(4);
          expect(ch.correctIndex).toBeGreaterThanOrEqual(0);
          expect(ch.correctIndex).toBeLessThan(4);
        }
        if (ch.type === 'step-builder') {
          expect(ch.steps.length).toBeGreaterThanOrEqual(3);
        }
      }
      if (c.id !== 'k-counting') {
        expect(c.prerequisites.length).toBeGreaterThanOrEqual(1);
      }
      expect(CONCEPT_MAP[c.id]).toBe(c);
    }
    expect(CONCEPT_MAP['g3-fractions-intro'].transferChallenges?.length).toBeGreaterThanOrEqual(2);
    const ratioTransfers = CONCEPT_MAP['g6-ratios-rates'].transferChallenges ?? [];
    expect(ratioTransfers.length).toBeGreaterThanOrEqual(2);
    expect(ratioTransfers.some((ch) => ch.type === 'numeric-input')).toBe(true);
    expect(ratioTransfers.some((ch) => ch.type === 'interactive-target')).toBe(true);
  });
});
