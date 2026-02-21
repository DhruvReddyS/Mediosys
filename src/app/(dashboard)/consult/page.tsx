"use client";

import { MessageCircle, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConsultPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <MessageCircle className="h-7 w-7 text-medical-blue-600" />
          AI Medical Consultation
        </h1>
        <p className="text-muted-foreground mt-1">
          Get instant AI-powered medical guidance and symptom analysis
        </p>
      </div>

      <Card className="flex flex-col h-[calc(100vh-16rem)]">
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Consultation Chat
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <div className="flex-1 flex items-center justify-center rounded-lg border border-dashed border-border bg-muted/30">
            <div className="text-center space-y-3">
              <MessageCircle className="h-12 w-12 text-muted-foreground/50 mx-auto" />
              <p className="text-muted-foreground font-medium">
                Start a new AI consultation
              </p>
              <p className="text-sm text-muted-foreground/70">
                Describe your symptoms or ask a health-related question
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <div className="flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm text-muted-foreground">
              Type your message...
            </div>
            <button className="rounded-lg bg-medical-blue-600 px-4 py-3 text-white hover:bg-medical-blue-700 transition-colors">
              <Send className="h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
