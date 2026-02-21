import type { DefaultSession } from "next-auth";

export enum Role {
  PATIENT = "PATIENT",
  CAREGIVER = "CAREGIVER",
  DOCTOR = "DOCTOR",
  ADMIN = "ADMIN",
}

export type Permission = {
  action: "create" | "read" | "update" | "delete" | "manage";
  resource:
    | "profile"
    | "vitals"
    | "medications"
    | "appointments"
    | "lab_reports"
    | "health_records"
    | "ai_insights"
    | "emergency"
    | "users"
    | "settings"
    | "vault"
    | "mental_health"
    | "trials";
};

export interface UserSession extends DefaultSession {
  user: {
    id: string;
    role: Role;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

declare module "next-auth" {
  interface Session extends UserSession {}

  interface User {
    role: Role;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: Role;
  }
}
