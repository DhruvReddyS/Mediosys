"use client";

import { Bell, Search, Sun, Moon, Menu, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useTheme } from "@/components/shared/theme-provider";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils/cn";

export function Topbar() {
  const { data: session } = useSession();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur-sm px-4 transition-all duration-300",
        sidebarOpen ? "ml-64" : "ml-16"
      )}
    >
      {/* Left: Mobile menu + Search */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="touch-target flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm outline-none placeholder:text-muted-foreground w-48 lg:w-72"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={() =>
            setTheme(resolvedTheme === "dark" ? "light" : "dark")
          }
          className="touch-target flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors"
          aria-label="Toggle theme"
        >
          {resolvedTheme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>

        {/* Notifications */}
        <button
          className="touch-target relative flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-medical-red-500" />
        </button>

        {/* User */}
        {session?.user && (
          <div className="flex items-center gap-3 ml-2">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">{session.user.name}</p>
              <p className="text-xs text-muted-foreground">
                {((session.user as unknown as Record<string, unknown>).role as string) || "Patient"}
              </p>
            </div>
            <div className="h-9 w-9 rounded-full bg-medical-blue-600 flex items-center justify-center text-white text-sm font-medium">
              {session.user.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="touch-target flex items-center justify-center rounded-md p-2 hover:bg-accent transition-colors"
              aria-label="Sign out"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
