"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageCircle,
  FlaskConical,
  FileText,
  Mic,
  Pill,
  Brain,
  Apple,
  Users,
  Stethoscope,
  Shield,
  AlertTriangle,
  ScanLine,
  Settings,
  ChevronLeft,
  Heart,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useUIStore } from "@/stores/ui-store";
import { ScrollArea } from "@/components/ui/scroll-area";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "AI Consult", href: "/consult", icon: MessageCircle },
  { label: "Lab Reports", href: "/lab-reports", icon: FileText },
  { label: "Medications", href: "/medications", icon: Pill },
  { label: "MediScribe", href: "/mediscribe", icon: Mic },
  { label: "Clinical Trials", href: "/trials", icon: FlaskConical },
  { label: "Mental Health", href: "/mental-health", icon: Brain },
  { label: "Wellness", href: "/wellness", icon: Apple },
  { label: "Medical Imaging", href: "/imaging", icon: ScanLine },
  { label: "Family", href: "/family", icon: Users },
  { label: "Doctor Portal", href: "/doctor", icon: Stethoscope },
  { label: "Vault", href: "/vault", icon: Shield },
  { label: "Emergency", href: "/emergency", icon: AlertTriangle },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-border bg-sidebar text-sidebar-foreground transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {sidebarOpen && (
          <Link href="/dashboard" className="flex items-center gap-2">
            <Heart className="h-7 w-7 text-medical-blue-600" />
            <span className="text-xl font-bold text-foreground">
              Medio<span className="text-medical-blue-600">Sys</span>
            </span>
          </Link>
        )}
        <button
          onClick={toggleSidebar}
          className="touch-target flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors"
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <ChevronLeft
            className={cn(
              "h-5 w-5 transition-transform",
              !sidebarOpen && "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Navigation */}
      <ScrollArea className="h-[calc(100vh-4rem)]">
        <nav className="flex flex-col gap-1 p-2">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors touch-target",
                  isActive
                    ? "bg-medical-blue-600 text-white"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>
    </aside>
  );
}
