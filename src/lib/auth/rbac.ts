export type Role = "PATIENT" | "CAREGIVER" | "DOCTOR" | "ADMIN";

export type Resource =
  | "health_records"
  | "medications"
  | "lab_reports"
  | "conversations"
  | "appointments"
  | "mental_health"
  | "vault"
  | "imaging"
  | "trials"
  | "family"
  | "doctor_portal"
  | "admin"
  | "users"
  | "audit_logs";

export type Action = "create" | "read" | "update" | "delete" | "manage";

type PermissionMatrix = Record<Role, Partial<Record<Resource, Action[]>>>;

const permissions: PermissionMatrix = {
  PATIENT: {
    health_records: ["create", "read", "update"],
    medications: ["create", "read", "update", "delete"],
    lab_reports: ["create", "read"],
    conversations: ["create", "read"],
    appointments: ["create", "read", "update"],
    mental_health: ["create", "read", "update", "delete"],
    vault: ["create", "read", "delete"],
    imaging: ["create", "read"],
    trials: ["read"],
    family: ["read"],
  },
  CAREGIVER: {
    health_records: ["read"],
    medications: ["read", "update"],
    lab_reports: ["read"],
    conversations: ["read"],
    appointments: ["create", "read", "update"],
    mental_health: ["read"],
    vault: ["read"],
    imaging: ["read"],
    family: ["read"],
  },
  DOCTOR: {
    health_records: ["read", "update"],
    medications: ["create", "read", "update"],
    lab_reports: ["read", "update"],
    conversations: ["create", "read"],
    appointments: ["create", "read", "update", "delete"],
    vault: ["read"],
    imaging: ["read", "update"],
    doctor_portal: ["read", "update", "manage"],
  },
  ADMIN: {
    health_records: ["manage"],
    medications: ["manage"],
    lab_reports: ["manage"],
    conversations: ["manage"],
    appointments: ["manage"],
    mental_health: ["manage"],
    vault: ["manage"],
    imaging: ["manage"],
    trials: ["manage"],
    family: ["manage"],
    doctor_portal: ["manage"],
    admin: ["manage"],
    users: ["manage"],
    audit_logs: ["read"],
  },
};

export function can(role: Role, action: Action, resource: Resource): boolean {
  const rolePerms = permissions[role];
  if (!rolePerms) return false;
  const resourcePerms = rolePerms[resource];
  if (!resourcePerms) return false;
  return resourcePerms.includes(action) || resourcePerms.includes("manage");
}
