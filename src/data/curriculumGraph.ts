import { ConceptNode } from '../types/curriculum';
import { CONCEPTS_K2 } from './conceptsK2';
import { CONCEPTS_35 } from './concepts35';
import { CONCEPTS_67 } from './concepts67';
import { CONCEPTS_89 } from './concepts89';
import { CONCEPTS_1012 } from './concepts1012';

export const ALL_CONCEPTS: ConceptNode[] = [
  ...CONCEPTS_K2,
  ...CONCEPTS_35,
  ...CONCEPTS_67,
  ...CONCEPTS_89,
  ...CONCEPTS_1012,
];

export const CONCEPT_MAP: Record<string, ConceptNode> = Object.fromEntries(
  ALL_CONCEPTS.map((c) => [c.id, c])
);

export const LEADS_TO_MAP: Record<string, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const c of ALL_CONCEPTS) {
    map[c.id] = [];
  }
  for (const c of ALL_CONCEPTS) {
    for (const prereq of c.prerequisites) {
      if (map[prereq]) {
        map[prereq].push(c.id);
      }
    }
  }
  return map;
})();

export function getAncestors(id: string): Set<string> {
  const visited = new Set<string>();
  const queue = [...(CONCEPT_MAP[id]?.prerequisites ?? [])];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (visited.has(curr)) continue;
    visited.add(curr);
    for (const p of CONCEPT_MAP[curr]?.prerequisites ?? []) {
      if (!visited.has(p)) queue.push(p);
    }
  }
  return visited;
}

export function getDescendants(id: string): Set<string> {
  const visited = new Set<string>();
  const queue = [...(LEADS_TO_MAP[id] ?? [])];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (visited.has(curr)) continue;
    visited.add(curr);
    for (const next of LEADS_TO_MAP[curr] ?? []) {
      if (!visited.has(next)) queue.push(next);
    }
  }
  return visited;
}

/**
 * Returns topologically ordered learning path from foundational roots up to targetId (inclusive).
 */
export function getShortestLearningPath(targetId: string): string[] {
  const ancestors = getAncestors(targetId);
  const subset = new Set<string>([...ancestors, targetId]);
  const inDegree: Record<string, number> = {};
  for (const id of subset) {
    inDegree[id] = (CONCEPT_MAP[id]?.prerequisites ?? []).filter((p) => subset.has(p)).length;
  }
  const queue = [...subset].filter((id) => inDegree[id] === 0);
  queue.sort((a, b) => (CONCEPT_MAP[a]?.gradeOrder ?? 0) - (CONCEPT_MAP[b]?.gradeOrder ?? 0));

  const result: string[] = [];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    result.push(curr);
    for (const next of LEADS_TO_MAP[curr] ?? []) {
      if (!subset.has(next)) continue;
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
        queue.sort((a, b) => (CONCEPT_MAP[a]?.gradeOrder ?? 0) - (CONCEPT_MAP[b]?.gradeOrder ?? 0));
      }
    }
  }
  return result;
}

export interface DagValidationResult {
  valid: boolean;
  totalNodes: number;
  missingReferences: string[];
  selfLoops: string[];
  cycleNodes: string[];
  topologicalOrder: string[];
}

export function validateCurriculumDAG(): DagValidationResult {
  const missingReferences: string[] = [];
  const selfLoops: string[] = [];
  const inDegree: Record<string, number> = {};

  for (const c of ALL_CONCEPTS) {
    inDegree[c.id] = 0;
  }

  for (const c of ALL_CONCEPTS) {
    for (const prereq of c.prerequisites) {
      if (prereq === c.id) {
        selfLoops.push(c.id);
      } else if (!CONCEPT_MAP[prereq]) {
        missingReferences.push(`${c.id} -> missing prereq ${prereq}`);
      } else {
        inDegree[c.id]++;
      }
    }
    for (const link of c.crossLinks) {
      if (!CONCEPT_MAP[link.targetId]) {
        missingReferences.push(`${c.id} -> missing crossLink ${link.targetId}`);
      }
    }
  }

  const queue = ALL_CONCEPTS.filter((c) => inDegree[c.id] === 0).map((c) => c.id);
  const topologicalOrder: string[] = [];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    topologicalOrder.push(curr);
    for (const next of LEADS_TO_MAP[curr] ?? []) {
      inDegree[next]--;
      if (inDegree[next] === 0) {
        queue.push(next);
      }
    }
  }

  const visitedSet = new Set(topologicalOrder);
  const cycleNodes = ALL_CONCEPTS.filter((c) => !visitedSet.has(c.id)).map((c) => c.id);

  return {
    valid: missingReferences.length === 0 && selfLoops.length === 0 && cycleNodes.length === 0,
    totalNodes: ALL_CONCEPTS.length,
    missingReferences,
    selfLoops,
    cycleNodes,
    topologicalOrder,
  };
}
