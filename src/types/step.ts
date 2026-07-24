export type StepStatus = "pending" | "in_progress" | "completed";
export type StepOrigin = "user" | "ai";

export interface Step {
  id: string;
  title: string;
  description: string;
  status: StepStatus;
  origin: StepOrigin;
  order: number;
}
