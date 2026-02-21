"use client";

import { cn } from "@/lib/utils/cn";
import { ShieldCheck, ShieldAlert, ShieldQuestion } from "lucide-react";

interface ConfidenceBadgeProps {
  confidence: number;
  showLabel?: boolean;
  size?: "sm" | "md";
}

export function ConfidenceBadge({
  confidence,
  showLabel = true,
  size = "sm",
}: ConfidenceBadgeProps) {
  const percentage = Math.round(confidence * 100);

  let color: string;
  let bgColor: string;
  let label: string;
  let Icon: typeof ShieldCheck;

  if (percentage >= 80) {
    color = "text-medical-green-600";
    bgColor = "bg-medical-green-50 dark:bg-medical-green-600/10";
    label = "High confidence";
    Icon = ShieldCheck;
  } else if (percentage >= 50) {
    color = "text-medical-amber-500";
    bgColor = "bg-medical-amber-50 dark:bg-medical-amber-500/10";
    label = "Moderate confidence";
    Icon = ShieldQuestion;
  } else {
    color = "text-medical-red-500";
    bgColor = "bg-medical-red-50 dark:bg-medical-red-600/10";
    label = "Low confidence";
    Icon = ShieldAlert;
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
        bgColor,
        color,
        size === "sm" ? "text-xs" : "text-sm"
      )}
      title={`AI Confidence: ${percentage}%`}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
      <span className="font-medium">{percentage}%</span>
      {showLabel && <span className="hidden sm:inline">{label}</span>}
    </div>
  );
}
