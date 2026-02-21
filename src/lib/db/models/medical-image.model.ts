import mongoose, { Schema, type Document } from "mongoose";

export interface IMedicalImage extends Document {
  userId: string;
  imageUrl: string;
  imageType: "xray" | "skin_lesion" | "mri" | "ct" | "other";
  bodyPart: string;
  analysis?: {
    findings: string[];
    confidence: number;
    recommendations: string[];
    annotationData?: Record<string, unknown>;
  };
  dicomMetadata?: Record<string, unknown>;
  createdAt: Date;
}

const MedicalImageSchema = new Schema<IMedicalImage>(
  {
    userId: { type: String, required: true, index: true },
    imageUrl: { type: String, required: true },
    imageType: {
      type: String,
      enum: ["xray", "skin_lesion", "mri", "ct", "other"],
      required: true,
    },
    bodyPart: { type: String, required: true },
    analysis: {
      findings: [String],
      confidence: Number,
      recommendations: [String],
      annotationData: Schema.Types.Mixed,
    },
    dicomMetadata: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const MedicalImage =
  mongoose.models.MedicalImage ||
  mongoose.model<IMedicalImage>("MedicalImage", MedicalImageSchema);
