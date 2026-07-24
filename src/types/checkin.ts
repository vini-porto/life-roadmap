export interface CheckInTraitSnapshot {
  traitId: string;
  score: number;
}

export interface CheckIn {
  id: string;
  date: string;
  traitSnapshots: CheckInTraitSnapshot[];
  completedObjectiveIds: string[];
  completedStepIds: string[];
}
