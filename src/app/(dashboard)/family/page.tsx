"use client";

import { Users, UserPlus, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FamilyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Users className="h-7 w-7 text-medical-blue-600" />
          Family &amp; Caregiver
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage family members and caregiver access to health records
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-500" />
              Family Members
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-40 rounded-lg border border-dashed border-border bg-muted/30">
              <Users className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">
                No family members added yet
              </p>
              <button className="mt-3 flex items-center gap-1 text-sm font-medium text-medical-blue-600 hover:underline">
                <UserPlus className="h-4 w-4" />
                Add Family Member
              </button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-emerald-500" />
              Caregiver Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-40 rounded-lg border border-dashed border-border bg-muted/30">
              <Shield className="h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm text-muted-foreground">
                Manage caregiver access permissions
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                Grant or revoke access to your health data
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
