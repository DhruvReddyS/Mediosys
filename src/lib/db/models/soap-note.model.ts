import mongoose, { Schema, type Document } from "mongoose";

export interface ISoapNote extends Document {
  userId: string;
  patientId: string;
  appointmentId?: string;
  transcription: string;
  soapNote: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  icdCodes: Array<{ code: string; description: string }>;
  cptCodes: Array<{ code: string; description: string }>;
  prescriptions: Array<{
    medication: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }>;
  drugInteractions: Array<{
    drug1: string;
    drug2: string;
    severity: string;
    description: string;
  }>;
  status: "draft" | "finalized";
  createdAt: Date;
  updatedAt: Date;
}

const SoapNoteSchema = new Schema<ISoapNote>(
  {
    userId: { type: String, required: true, index: true },
    patientId: { type: String, required: true, index: true },
    appointmentId: String,
    transcription: { type: String, required: true },
    soapNote: {
      subjective: { type: String, default: "" },
      objective: { type: String, default: "" },
      assessment: { type: String, default: "" },
      plan: { type: String, default: "" },
    },
    icdCodes: [{ code: String, description: String }],
    cptCodes: [{ code: String, description: String }],
    prescriptions: [
      {
        medication: String,
        dosage: String,
        frequency: String,
        duration: String,
        instructions: String,
      },
    ],
    drugInteractions: [
      {
        drug1: String,
        drug2: String,
        severity: String,
        description: String,
      },
    ],
    status: { type: String, enum: ["draft", "finalized"], default: "draft" },
  },
  { timestamps: true }
);

export const SoapNote =
  mongoose.models.SoapNote ||
  mongoose.model<ISoapNote>("SoapNote", SoapNoteSchema);
