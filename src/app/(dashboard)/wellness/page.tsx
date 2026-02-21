"use client";

import { Apple, Salad, Dumbbell, Syringe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function WellnessPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Apple className="h-7 w-7 text-medical-blue-600" />
          Wellness &amp; Prevention
        </h1>
        <p className="text-muted-foreground mt-1">
          Personalized diet plans, fitness tracking, and vaccination schedules
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Salad className="h-4 w-4 text-emerald-500" />
              Diet Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["Balanced Nutrition", "Heart-Healthy Diet", "Low Sugar Plan"].map(
                (plan) => (
                  <div
                    key={plan}
                    className="rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-medium">{plan}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Tap to view details
                    </p>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-blue-500" />
              Fitness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-40 rounded-lg border border-dashed border-border bg-muted/30">
              <Dumbbell className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">
                Set up your fitness goals
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Track steps, workouts, and activity
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Syringe className="h-4 w-4 text-violet-500" />
              Vaccinations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Flu Shot", status: "Due", date: "Recommended annually" },
                { name: "COVID-19 Booster", status: "Up to date", date: "Last: 6 months ago" },
                { name: "Tetanus", status: "Up to date", date: "Last: 3 years ago" },
              ].map((vax) => (
                <div
                  key={vax.name}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{vax.name}</p>
                    <p className="text-xs text-muted-foreground">{vax.date}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      vax.status === "Due"
                        ? "text-amber-600 bg-amber-50"
                        : "text-emerald-600 bg-emerald-50"
                    }`}
                  >
                    {vax.status}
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
