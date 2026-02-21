"use client";

import { Mic, MicOff, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MediScribePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Mic className="h-7 w-7 text-medical-blue-600" />
          MediScribe AI
        </h1>
        <p className="text-muted-foreground mt-1">
          Real-time medical transcription with automated SOAP note generation
        </p>
      </div>

      <div className="flex justify-center">
        <button className="flex items-center gap-2 rounded-full bg-medical-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-medical-blue-700 transition-colors">
          <Mic className="h-4 w-4" />
          Start Recording
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="min-h-[400px] flex flex-col">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MicOff className="h-4 w-4 text-muted-foreground" />
              Live Transcription
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="flex items-center justify-center h-full rounded-lg border border-dashed border-border bg-muted/30 min-h-[300px]">
              <p className="text-sm text-muted-foreground text-center">
                Press &quot;Start Recording&quot; to begin live transcription.
                <br />
                <span className="text-xs text-muted-foreground/70">
                  Audio will be transcribed in real-time
                </span>
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="min-h-[400px] flex flex-col">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              SOAP Note
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1">
            <div className="space-y-3 h-full">
              {["Subjective", "Objective", "Assessment", "Plan"].map(
                (section) => (
                  <div
                    key={section}
                    className="rounded-lg border border-border bg-muted/30 p-3"
                  >
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {section}
                    </p>
                    <p className="text-sm text-muted-foreground/70 mt-1">
                      Waiting for transcription...
                    </p>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
