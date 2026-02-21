import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MobileNav } from "@/components/layout/mobile-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Topbar />
      <main className="ml-16 md:ml-64 transition-all duration-300 pb-20 md:pb-0">
        <div className="p-4 md:p-6 lg:p-8">{children}</div>
      </main>
      <MobileNav />
    </div>
  );
}
