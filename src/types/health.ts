export enum VitalType {
  BLOOD_PRESSURE = "blood_pressure",
  HEART_RATE = "heart_rate",
  TEMPERATURE = "temperature",
  SPO2 = "spo2",
  GLUCOSE = "glucose",
  WEIGHT = "weight",
}

export interface VitalReading {
  id: string;
  userId: string;
  type: VitalType;
  value: number;
  unit: string;
  secondaryValue?: number; // e.g., diastolic for blood pressure
  secondaryUnit?: string;
  notes?: string;
  source: "manual" | "device" | "import";
  recordedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface HealthProfile {
  id: string;
  userId: string;
  dateOfBirth?: Date;
  gender?: "male" | "female" | "other" | "prefer_not_to_say";
  bloodType?: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
  height?: number; // in cm
  weight?: number; // in kg
  allergies: string[];
  chronicConditions: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface TimelineEvent {
  id: string;
  userId: string;
  type:
    | "vital_reading"
    | "medication"
    | "appointment"
    | "lab_report"
    | "note"
    | "ai_insight"
    | "emergency";
  title: string;
  description?: string;
  severity?: "low" | "medium" | "high" | "critical";
  metadata?: Record<string, unknown>;
  occurredAt: Date;
  createdAt: Date;
}

export interface RiskScore {
  id: string;
  userId: string;
  category: string;
  score: number; // 0-100
  level: "low" | "moderate" | "high" | "critical";
  factors: {
    name: string;
    impact: "positive" | "negative" | "neutral";
    weight: number;
    description: string;
  }[];
  recommendations: string[];
  calculatedAt: Date;
  validUntil: Date;
}
