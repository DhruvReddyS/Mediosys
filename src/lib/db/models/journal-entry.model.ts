import mongoose, { Schema, type Document } from "mongoose";

export interface IJournalEntry extends Document {
  userId: string;
  content: string;
  aiReflection?: string;
  sentimentScore?: number;
  themes: string[];
  createdAt: Date;
}

const JournalEntrySchema = new Schema<IJournalEntry>(
  {
    userId: { type: String, required: true, index: true },
    content: { type: String, required: true },
    aiReflection: String,
    sentimentScore: Number,
    themes: [String],
  },
  { timestamps: true }
);

JournalEntrySchema.index({ userId: 1, createdAt: -1 });

export const JournalEntry =
  mongoose.models.JournalEntry ||
  mongoose.model<IJournalEntry>("JournalEntry", JournalEntrySchema);
