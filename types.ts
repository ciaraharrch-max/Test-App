
export type MoodValue = 1 | 2 | 3 | 4 | 5;

export interface SurveyEntry {
  id: string;
  timestamp: number;
  mood: MoodValue;
  comment: string;
}

export interface ActionPlan {
  points: string[];
}
