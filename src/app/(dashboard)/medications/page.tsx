"use client";

import { Pill, Clock, CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const placeholderMeds = [
  { name: "Lisinopril 10mg", schedule: "Once daily - Morning", status: "Active" },
  { name: "Metformin 500mg", schedule: "Twice daily - Morning & Evening", status: "Active" },
  { name: "Vitamin D3 1000IU", schedule: "Once daily - Morning", status: "Active" },
];

const todaySchedule = [
  { time: "8:00 AM", med: "Lisinopril 10mg", taken: false },
  { time: "8:00 AM", med: "Metformin 500mg", taken: false },
  { time: "8:00 AM", med: "Vitamin D3 1000IU", taken: false },
  { time: "8:00 PM", med: "Metformin 500mg", taken: false },
];

export default function MedicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Pill className="h-7 w-7 text-medical-blue-600" />
          Medication Management
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your medications, schedules, and interactions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Pill className="h-4 w-4 text-blue-500" />
              Active Medications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {placeholderMeds.map((med) => (
                <div
                  key={med.name}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{med.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {med.schedule}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    {med.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-violet-500" />
              Today&apos;s Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todaySchedule.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-lg border border-border p-3"
                >
                  <div className="h-4 w-4 rounded-full border-2 border-muted-foreground/30" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.med}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <CalendarDays className="h-3 w-3" />
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
