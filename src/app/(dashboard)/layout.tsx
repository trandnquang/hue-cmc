import Link from "next/link";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Toaster } from "@/components/ui/sonner";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-muted/40">
      {/* Sidebar for Desktop, hidden on Mobile */}
      <div className="hidden md:block md:w-64 md:shrink-0 border-r bg-background">
        <Sidebar userRole={session?.user.role} />
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        {/* Header containing Mobile Sidebar trigger and User dropdown */}
        <Header user={session?.user} />

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
