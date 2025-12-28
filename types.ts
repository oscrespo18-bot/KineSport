
export interface PlayerData {
  name: string;
  age: number;
  category: string;
  position: string;
  professorName: string;
}

export interface InjuryData {
  date: string;
  bodyPart: string;
  severity: 'Leve' | 'Moderada' | 'Grave';
  description: string;
}

export interface IllnessData {
  date: string;
  symptoms: string;
  severity: 'Leve' | 'Moderada' | 'Severa';
}

export interface RecoveryPhase {
  title: string;
  duration: string;
  exercises: string[];
  goals: string;
}

export interface RecoveryPlan {
  type: 'injury' | 'illness';
  diagnosisSummary: string;
  estimatedTotalWeeks?: string;
  // For Injury
  phases?: RecoveryPhase[];
  // For Illness
  possibleDiagnosis?: string;
  treatmentWithMeds?: string;
  treatmentWithoutMeds?: string;
  // Common
  generalPrecautions: string[];
  lifestyleAdvice: string;
}
