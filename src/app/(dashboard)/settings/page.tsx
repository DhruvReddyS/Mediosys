"use client";

import { Settings, User, Lock, Bell, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const settingsSections = [
  {
    title: "Profile",
    icon: User,
    description: "Update your personal information, photo, and contact details",
    color: "text-blue-500",
  },
  {
    title: "Security",
    icon: Lock,
    description: "Manage your password, two-factor authentication, and sessions",
    color: "text-emerald-500",
  },
  {
    title: "Notifications",
    icon: Bell,
    description: "Configure email, push, and SMS notification preferences",
    color: "text-amber-500",
  },
  {
    title: "Preferences",
    icon: SlidersHorizontal,
    description: "Language, theme, accessibility, and display settings",
    color: "text-violet-500",
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <Settings className="h-7 w-7 text-medical-blue-600" />
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section) => (
          <Card
            key={section.title}
            className="hover:shadow-md transition-shadow cursor-pointer"
          >
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <section.icon className={`h-5 w-5 ${section.color}`} />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {section.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
