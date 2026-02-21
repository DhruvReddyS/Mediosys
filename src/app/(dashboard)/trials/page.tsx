"use client";

import { FlaskConical, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TrialsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <FlaskConical className="h-7 w-7 text-medical-blue-600" />
          Clinical Trial Matcher
        </h1>
        <p className="text-muted-foreground mt-1">
          Find clinical trials that match your health profile
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3">
              <Search className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Search for clinical trials matching your health profile...
              </span>
            </div>
            <button className="rounded-lg bg-medical-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-medical-blue-700 transition-colors">
              Search
            </button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Recommended Trials
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-32 rounded-lg border border-dashed border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                No matching trials yet. Run a search to get started.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Saved Trials
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-32 rounded-lg border border-dashed border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                No saved trials. Bookmark trials to track them here.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
