export interface TraitScoreSnapshot {
  date: string;
  score: number;
}

export interface Trait {
  id: string;
  name: string;
  description: string;
  currentScore: number;
  scoreHistory: TraitScoreSnapshot[];
}
