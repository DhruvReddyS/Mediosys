export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  richContent?: {
    type: "symptom_list" | "medication_info" | "lab_summary" | "red_flag" | "follow_up";
    data: Record<string, unknown>;
  };
  timestamp: string;
  confidence?: number;
  safetyFlags?: string[];
}

export interface Conversation {
  id: string;
  sessionId: string;
  messages: ChatMessage[];
  context: {
    symptoms: string[];
    suggestedConditions: string[];
    redFlagsDetected: string[];
    language: string;
  };
  createdAt: string;
  updatedAt: string;
}
