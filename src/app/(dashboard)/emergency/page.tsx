"use client";

import { AlertTriangle, Phone, MapPin, Hospital } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nearbyHospitals = [
  { name: "City General Hospital", distance: "1.2 miles", er: "Open 24/7" },
  { name: "St. Mary's Medical Center", distance: "2.5 miles", er: "Open 24/7" },
  { name: "University Health System", distance: "3.8 miles", er: "Open 24/7" },
];

export default function EmergencyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <AlertTriangle className="h-7 w-7 text-medical-blue-600" />
          Emergency Services
        </h1>
        <p className="text-muted-foreground mt-1">
          Quick access to emergency contacts, SOS alerts, and nearby hospitals
        </p>
      </div>

      <Card className="border-red-200 bg-red-50/50">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center justify-center py-8">
            <button className="h-32 w-32 rounded-full bg-red-600 hover:bg-red-700 transition-colors shadow-lg shadow-red-200 flex flex-col items-center justify-center text-white">
              <Phone className="h-10 w-10 mb-1" />
              <span className="text-2xl font-bold">SOS</span>
            </button>
            <p className="text-sm text-red-700 font-medium mt-4">
              Tap to send an emergency alert
            </p>
            <p className="text-xs text-red-600/70 mt-1">
              This will notify your emergency contacts and share your location
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Hospital className="h-4 w-4 text-blue-500" />
            Nearby Hospitals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {nearbyHospitals.map((hospital) => (
              <div
                key={hospital.name}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div>
                  <p className="text-sm font-medium">{hospital.name}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {hospital.distance} &middot; {hospital.er}
                  </p>
                </div>
                <button className="text-xs font-medium text-medical-blue-600 hover:underline">
                  Directions
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
