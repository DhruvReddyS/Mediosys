"use client";

import { Stethoscope, Users, CalendarClock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const queueItems = [
  { name: "Patient #1", time: "9:00 AM", status: "Waiting", type: "Follow-up" },
  { name: "Patient #2", time: "9:30 AM", status: "Waiting", type: "New Visit" },
  { name: "Patient #3", time: "10:00 AM", status: "Scheduled", type: "Consultation" },
];

const appointments = [
  { patient: "John D.", time: "9:00 AM", type: "Follow-up" },
  { patient: "Sarah M.", time: "9:30 AM", type: "New Visit" },
  { patient: "Robert K.", time: "10:00 AM", type: "Consultation" },
  { patient: "Emily W.", time: "10:30 AM", type: "Lab Review" },
  { patient: "Michael T.", time: "11:00 AM", type: "Follow-up" },
];

export default function DoctorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Stethoscope className="h-7 w-7 text-medical-blue-600" />
          Doctor Portal
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your patients, appointments, and clinical workflows
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4 text-amber-500" />
              Patient Queue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {queueItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.time} &middot; {item.type}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      item.status === "Waiting"
                        ? "text-amber-600 bg-amber-50"
                        : "text-blue-600 bg-blue-50"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-violet-500" />
              Today&apos;s Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {appointments.map((appt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{appt.patient}</p>
                    <p className="text-xs text-muted-foreground">
                      {appt.type}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {appt.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
