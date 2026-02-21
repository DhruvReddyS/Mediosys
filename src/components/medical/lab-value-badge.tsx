"use client";

import { cn } from "@/lib/utils/cn";

interface LabValueBadgeProps {
  testName: string;
  value: number;
  unit: string;
  status: "normal" | "borderline" | "abnormal" | "critical";
  referenceMin?: number | null;
  referenceMax?: number | null;
}

const statusConfig = {
  normal: {
    bg: "bg-medical-green-50 dark:bg-medical-green-600/10",
    text: "text-medical-green-600",
    border: "border-medical-green-200 dark:border-medical-green-600/30",
    label: "Normal",
  },
  borderline: {
    bg: "bg-medical-amber-50 dark:bg-medical-amber-500/10",
    text: "text-medical-amber-500",
    border: "border-medical-amber-200 dark:border-medical-amber-500/30",
    label: "Borderline",
  },
  abnormal: {
    bg: "bg-orange-50 dark:bg-orange-500/10",
    text: "text-orange-600",
    border: "border-orange-200 dark:border-orange-500/30",
    label: "Abnormal",
  },
  critical: {
    bg: "bg-medical-red-50 dark:bg-medical-red-600/10",
    text: "text-medical-red-600",
    border: "border-medical-red-200 dark:border-medical-red-600/30",
    label: "Critical",
  },
};

export function LabValueBadge({
  testName,
  value,
  unit,
  status,
  referenceMin,
  referenceMax,
}: LabValueBadgeProps) {
  const config = statusConfig[status];

  return (
    <div className={cn("rounded-lg border p-3", config.bg, config.border)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{testName}</span>
        <span className={cn("text-xs font-semibold rounded-full px-2 py-0.5", config.bg, config.text)}>
          {config.label}
        </span>
      </div>
      <div className="mt-1">
        <span className={cn("text-lg font-bold", config.text)}>
          {value} {unit}
        </span>
      </div>
      {(referenceMin != null || referenceMax != null) && (
        <p className="text-xs text-muted-foreground mt-1">
          Ref: {referenceMin ?? "—"} - {referenceMax ?? "—"} {unit}
        </p>
      )}
    </div>
  );
}
