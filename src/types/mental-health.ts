export interface MoodEntry {
  id: string;
  mood: number; // 1-10
  energy?: number;
  anxiety?: number;
  sleep?: number;
  triggers: string[];
  activities: string[];
  notes?: string;
  recordedAt: string;
}

export interface AssessmentResult {
  id: string;
  type: "GAD7" | "PHQ9";
  score: number;
  severity: "minimal" | "mild" | "moderate" | "moderately_severe" | "severe";
  answers: Array<{ question: string; answer: number }>;
  completedAt: string;
}

export interface JournalEntry {
  id: string;
  content: string;
  aiReflection?: string;
  sentimentScore?: number;
  themes: string[];
  createdAt: string;
}
