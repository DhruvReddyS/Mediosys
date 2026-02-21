import { Heart } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-medical-blue-50 via-white to-medical-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <Heart className="h-8 w-8 text-medical-blue-600" />
        <span className="text-2xl font-bold">
          Medio<span className="text-medical-blue-600">Sys</span>
        </span>
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
