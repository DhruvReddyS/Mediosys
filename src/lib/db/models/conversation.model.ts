import mongoose, { Schema, type Document } from "mongoose";

export interface IMessage {
  role: "user" | "assistant" | "system";
  content: string;
  richContent?: {
    type: "symptom_list" | "medication_info" | "lab_summary" | "red_flag" | "follow_up";
    data: Record<string, unknown>;
  };
  timestamp: Date;
  confidence?: number;
  safetyFlags?: string[];
}

export interface IConversation extends Document {
  userId: string;
  sessionId: string;
  messages: IMessage[];
  context: {
    symptoms: string[];
    suggestedConditions: string[];
    redFlagsDetected: string[];
    language: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  role: { type: String, enum: ["user", "assistant", "system"], required: true },
  content: { type: String, required: true },
  richContent: {
    type: { type: String, enum: ["symptom_list", "medication_info", "lab_summary", "red_flag", "follow_up"] },
    data: Schema.Types.Mixed,
  },
  timestamp: { type: Date, default: Date.now },
  confidence: Number,
  safetyFlags: [String],
});

const ConversationSchema = new Schema<IConversation>(
  {
    userId: { type: String, required: true, index: true },
    sessionId: { type: String, required: true, unique: true },
    messages: [MessageSchema],
    context: {
      symptoms: [String],
      suggestedConditions: [String],
      redFlagsDetected: [String],
      language: { type: String, default: "en" },
    },
  },
  { timestamps: true }
);

ConversationSchema.index({ userId: 1, createdAt: -1 });

export const Conversation =
  mongoose.models.Conversation ||
  mongoose.model<IConversation>("Conversation", ConversationSchema);
