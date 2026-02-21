"use client";

import { Brain, SmilePlus, TrendingUp, Dumbbell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const moods = ["Great", "Good", "Okay", "Low", "Bad"];

const exercises = [
  { name: "Deep Breathing", duration: "5 min", category: "Relaxation" },
  { name: "Guided Meditation", duration: "10 min", category: "Mindfulness" },
  { name: "Gratitude Journal", duration: "5 min", category: "CBT" },
];

export default function MentalHealthPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Brain className="h-7 w-7 text-medical-blue-600" />
          Mental Health Companion
        </h1>
        <p className="text-muted-foreground mt-1">
          Track your mood, access guided exercises, and monitor your mental
          wellness
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <SmilePlus className="h-4 w-4 text-amber-500" />
            Mood Check-in
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">
            How are you feeling today?
          </p>
          <div className="flex gap-2">
            {moods.map((mood) => (
              <button
                key={mood}
                className="flex-1 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/50 transition-colors"
              >
                {mood}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              Recent Mood Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-40 rounded-lg border border-dashed border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                Complete daily check-ins to see your mood trends
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-violet-500" />
              Exercises
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {exercises.map((exercise) => (
                <div
                  key={exercise.name}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{exercise.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {exercise.duration} &middot; {exercise.category}
                    </p>
                  </div>
                  <button className="text-xs font-medium text-medical-blue-600 hover:underline">
                    Start
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
