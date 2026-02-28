import AdminDashboardClient from "@/components/AdminDashboardClient";
import { Button } from "@/components/ui/button";
import LogoutButton from "@/components/LogoutButton";
import Link from "next/link";

export const metadata = {
  title: "Admin Dashboard - Quickhire",
  description: "Manage job listings on Quickhire",
};

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-primary">Quickhire Admin</h1>
            <p className="text-sm text-muted-foreground">
              Manage your job listings
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/admin/add-job">
              <Button className="bg-primary hover:bg-primary/90 text-white">
                + Add New Job
              </Button>
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Job Listings
          </h2>
          <p className="text-muted-foreground">Manage all posted jobs</p>
        </div>

        <AdminDashboardClient />
      </div>
    </main>
  );
}
