export interface Medication {
  id: string;
  name: string;
  genericName?: string;
  dosage: string;
  frequency: string;
  route?: string;
  startDate: string;
  endDate?: string;
  prescribedBy?: string;
  rxcui?: string;
  isActive: boolean;
  refillDate?: string;
  notes?: string;
}

export interface MedicationSchedule {
  id: string;
  medicationId: string;
  timeOfDay: string;
  dayOfWeek?: number;
  medication?: Medication;
}

export interface DrugInteraction {
  drug1: string;
  drug2: string;
  severity: "none" | "mild" | "moderate" | "severe" | "contraindicated";
  description: string;
}

export interface AdherenceLog {
  id: string;
  medicationId: string;
  scheduledAt: string;
  takenAt?: string;
  status: "taken" | "missed" | "skipped";
}
