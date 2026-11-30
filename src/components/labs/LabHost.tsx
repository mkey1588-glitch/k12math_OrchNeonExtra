import React from 'react';
import { ConceptNode } from '../../types/curriculum';
import { Base10Blocks3D } from './Base10Blocks3D';
import { PolyhedraLab3D } from './PolyhedraLab3D';
import { ConicSections3D } from './ConicSections3D';
import { CalculusLab3D } from './CalculusLab3D';
import { NumberLineBalanceLab } from './NumberLineBalanceLab';
import { AreaArrayLab } from './AreaArrayLab';
import { FractionVisualLab } from './FractionVisualLab';
import { GeometryTransformLab } from './GeometryTransformLab';
import { RatioScaleLab } from './RatioScaleLab';
import { AlgebraBalanceLab } from './AlgebraBalanceLab';
import { FunctionGraphLab } from './FunctionGraphLab';
import { DataProbabilityLab } from './DataProbabilityLab';
import { UnitCircleWaveLab } from './UnitCircleWaveLab';
import { VectorMatrixLab } from './VectorMatrixLab';

interface LabHostProps {
  concept: ConceptNode;
  completedQuests: Record<string, boolean>;
  onCompleteQuest: (questId: string) => void;
}

export const LabHost: React.FC<LabHostProps> = ({
  concept,
  completedQuests,
  onCompleteQuest,
}) => {
  const props = {
    concept,
    variant: concept.labVariant,
    completedQuests,
    onCompleteQuest,
  };

  switch (concept.labType) {
    case 'base10-3d':
      return <Base10Blocks3D {...props} />;
    case 'polyhedra-3d':
      return <PolyhedraLab3D {...props} />;
    case 'conics-3d':
      return <ConicSections3D {...props} />;
    case 'calculus-3d':
      return <CalculusLab3D {...props} />;
    case 'number-line-balance':
      return <NumberLineBalanceLab {...props} />;
    case 'area-array':
      return <AreaArrayLab {...props} />;
    case 'fraction-visual':
      return <FractionVisualLab {...props} />;
    case 'geometry-transform':
      return <GeometryTransformLab {...props} />;
    case 'ratio-scale':
      return <RatioScaleLab {...props} />;
    case 'algebra-balance':
      return <AlgebraBalanceLab {...props} />;
    case 'function-graph':
      return <FunctionGraphLab {...props} />;
    case 'data-probability':
      return <DataProbabilityLab {...props} />;
    case 'unit-circle-wave':
      return <UnitCircleWaveLab {...props} />;
    case 'vector-matrix':
      return <VectorMatrixLab {...props} />;
  }
};
