"use client";

import { FileText, Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LabReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <FileText className="h-7 w-7 text-medical-blue-600" />
          Lab Report Interpreter
        </h1>
        <p className="text-muted-foreground mt-1">
          Upload lab reports for AI-powered analysis and plain-language
          explanations
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Upload Lab Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-48 rounded-lg border-2 border-dashed border-border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
            <Upload className="h-10 w-10 text-muted-foreground/50 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">
              Upload a lab report (PDF or image) for AI interpretation
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Drag and drop or click to browse
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Recent Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 rounded-lg border border-dashed border-border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              No reports uploaded yet. Upload a report to get started.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
