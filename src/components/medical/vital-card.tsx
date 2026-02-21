"use client";

import { cn } from "@/lib/utils/cn";
import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface VitalCardProps {
  title: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  status?: "normal" | "warning" | "critical";
}

export function VitalCard({ title, value, unit, icon: Icon, status = "normal" }: VitalCardProps) {
  const statusColors = {
    normal: "text-medical-green-600",
    warning: "text-medical-amber-500",
    critical: "text-medical-red-500",
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{title}</p>
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="mt-2">
          <span className={cn("text-2xl font-bold", statusColors[status])}>
            {value}
          </span>
          <span className="text-sm text-muted-foreground ml-1">{unit}</span>
        </div>
      </CardContent>
    </Card>
  );
}
