"use client";

import { ScanLine, Upload, Image } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ImagingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <ScanLine className="h-7 w-7 text-medical-blue-600" />
          Medical Imaging
        </h1>
        <p className="text-muted-foreground mt-1">
          Upload and analyze medical images with AI-powered diagnostics
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Upload Medical Images
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-48 rounded-lg border-2 border-dashed border-border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
            <Upload className="h-10 w-10 text-muted-foreground/50 mb-3" />
            <p className="text-sm font-medium text-muted-foreground">
              Upload medical images for AI analysis
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Supports X-rays, MRI, CT scans, ultrasound (DICOM, PNG, JPG)
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Image className="h-4 w-4 text-blue-500" />
            Recent Analyses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 rounded-lg border border-dashed border-border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              No images analyzed yet. Upload an image to get started.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
