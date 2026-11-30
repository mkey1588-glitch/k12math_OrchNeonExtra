import { CognitiveStageId, CognitiveStageMeta, MathStrand, RealmId, RealmMeta } from '../types/curriculum';

export const REALMS: Record<RealmId, RealmMeta> = {
  'dawn-meadow': {
    id: 'dawn-meadow',
    roman: 'I',
    name: 'Dawn Meadow',
    subtitle: 'Foundations of Number, Shape & Measure',
    grades: 'Grades K–2',
    stageId: 'early-explorers',
    color: '#F5B749',
    glowColor: 'rgba(245, 183, 73, 0.35)',
    description:
      'Sunlit gardens where tangible cubes, hopping number trails, clocks, and everyday blocks awaken mathematical curiosity.',
  },
  'sunstone-forge': {
    id: 'sunstone-forge',
    roman: 'II',
    name: 'Sunstone Forge',
    subtitle: 'Arrays, Fractions & 3D Architecture',
    grades: 'Grades 3–5',
    stageId: 'concrete-builders',
    color: '#F27457',
    glowColor: 'rgba(242, 116, 87, 0.35)',
    description:
      'Warm sandstone workshops where arrays forge multiplication, pizzas slice into fractions, and unit cubes fill 3D aquariums.',
  },
  'clockwork-harbor': {
    id: 'clockwork-harbor',
    roman: 'III',
    name: 'Clockwork Harbor',
    subtitle: 'Ratios, Balance Scales & Chance',
    grades: 'Grades 6–7',
    stageId: 'pattern-navigators',
    color: '#2DD4BF',
    glowColor: 'rgba(45, 212, 191, 0.35)',
    description:
      'Brass-and-seafoam docks powered by paint mixers, submarine depths, balance scales, and probability spinners.',
  },
  'prism-spire': {
    id: 'prism-spire',
    roman: 'IV',
    name: 'Prism Spire',
    subtitle: 'Linear Motion, Triangles & Quadratics',
    grades: 'Grades 8–9',
    stageId: 'pattern-navigators',
    color: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    description:
      'Crystalline towers connecting steep mountain ramps, water-filled Pythagorean squares, and soaring parabolic arcs.',
  },
  'horizon-citadel': {
    id: 'horizon-citadel',
    roman: 'V',
    name: 'Horizon Citadel',
    subtitle: 'Trigonometry, Solids & Vector Spaces',
    grades: 'Grades 10–11',
    stageId: 'abstract-architects',
    color: '#818CF8',
    glowColor: 'rgba(129, 140, 248, 0.35)',
    description:
      'High-altitude observatories where rotating Ferris wheels generate waves, logarithms tame growth, and matrices warp space.',
  },
  'infinity-observatory': {
    id: 'infinity-observatory',
    roman: 'VI',
    name: 'Infinity Observatory',
    subtitle: 'Conics, Normal Distributions & Calculus',
    grades: 'Grades 11–12',
    stageId: 'abstract-architects',
    color: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.35)',
    description:
      'The star-crowned dome where laser planes slice double cones, bell curves capture randomness, and limits unlock Calculus.',
  },
};

export const REALM_ORDER: RealmId[] = [
  'dawn-meadow',
  'sunstone-forge',
  'clockwork-harbor',
  'prism-spire',
  'horizon-citadel',
  'infinity-observatory',
];

export const COGNITIVE_STAGES: Record<CognitiveStageId, CognitiveStageMeta> = {
  'early-explorers': {
    id: 'early-explorers',
    name: 'Early Explorers',
    grades: 'Grades K–2',
    piagetBruner: 'Preoperational → Early Concrete · Enactive Play',
    pedagogyNote:
      'Uses touchable objects, playful animal/bakery stories, rhythmic counting, and direct visual patterns before abstract symbols.',
    accentColor: '#F5B749',
    defaultRealm: 'dawn-meadow',
    defaultDepth: 'story',
  },
  'concrete-builders': {
    id: 'concrete-builders',
    name: 'Concrete Builders',
    grades: 'Grades 3–5',
    piagetBruner: 'Concrete Operational · Iconic Models',
    pedagogyNote:
      'Connects hands-on grids, fraction bars, and 3D unit blocks to structured mental models and multi-step problem solving.',
    accentColor: '#F27457',
    defaultRealm: 'sunstone-forge',
    defaultDepth: 'visual',
  },
  'pattern-navigators': {
    id: 'pattern-navigators',
    name: 'Pattern Navigators',
    grades: 'Grades 6–8',
    piagetBruner: 'Early Formal Operational · Bridge to Symbolism',
    pedagogyNote:
      'Transitions from physical analogies (scales, paint ratios, pouring squares) into variables, graphs, and proportional reasoning.',
    accentColor: '#2DD4BF',
    defaultRealm: 'clockwork-harbor',
    defaultDepth: 'visual',
  },
  'abstract-architects': {
    id: 'abstract-architects',
    name: 'Abstract Architects',
    grades: 'Grades 9–12',
    piagetBruner: 'Formal Operational · Symbolic & Dynamic Systems',
    pedagogyNote:
      'Synthesizes geometric intuition, algebraic structure, and real-world engineering/science telemetry into unified theorems.',
    accentColor: '#818CF8',
    defaultRealm: 'horizon-citadel',
    defaultDepth: 'formal',
  },
};

export const STRAND_META: Record<
  MathStrand,
  { name: string; short: string; color: string; rowIndex: number }
> = {
  'number-operations': {
    name: 'Number & Operations',
    short: 'Numbers',
    color: '#F5B749',
    rowIndex: 0,
  },
  'algebra-functions': {
    name: 'Algebra & Functions',
    short: 'Algebra',
    color: '#38BDF8',
    rowIndex: 1,
  },
  'geometry-spatial': {
    name: 'Geometry & Spatial',
    short: 'Geometry',
    color: '#2DD4BF',
    rowIndex: 2,
  },
  'data-probability': {
    name: 'Data & Probability',
    short: 'Data & Chance',
    color: '#F472B6',
    rowIndex: 3,
  },
};
