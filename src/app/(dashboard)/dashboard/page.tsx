"use client";

import {
  LayoutDashboard,
  Heart,
  Activity,
  Pill,
  CalendarClock,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const dashboardCards = [
  {
    title: "Health Score",
    icon: Heart,
    value: "87/100",
    description: "Your overall health score based on recent data",
    color: "text-rose-500",
  },
  {
    title: "Vitals",
    icon: Activity,
    value: "Normal",
    description: "Blood pressure, heart rate, temperature",
    color: "text-emerald-500",
  },
  {
    title: "Medications",
    icon: Pill,
    value: "3 Active",
    description: "Currently prescribed medications",
    color: "text-blue-500",
  },
  {
    title: "Upcoming Appointments",
    icon: CalendarClock,
    value: "2 Scheduled",
    description: "Next: Dr. Smith on Monday",
    color: "text-violet-500",
  },
  {
    title: "Recent Activity",
    icon: Clock,
    value: "5 Events",
    description: "Lab results, prescriptions, and visits",
    color: "text-amber-500",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <LayoutDashboard className="h-7 w-7 text-medical-blue-600" />
          Health Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Your personalized health overview at a glance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dashboardCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
