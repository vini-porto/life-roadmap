import type { Step } from "./step";

export type ObjectiveStatus = "not_started" | "in_progress" | "completed";

export interface Objective {
  id: string;
  title: string;
  description: string;
  status: ObjectiveStatus;
  relatedTraitIds: string[];
  subObjectives: Objective[];
  steps: Step[];
  createdAt: string;
  updatedAt: string;
}
