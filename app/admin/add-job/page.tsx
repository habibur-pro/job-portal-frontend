import JobForm from "@/components/JobForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Add New Job - Quickhire Admin",
  description: "Add a new job listing to Quickhire",
};

export default function AddJobPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div>
            <h1 className="text-2xl font-bold text-primary">Quickhire Admin</h1>
            <p className="text-sm text-muted-foreground">
              Add a new job listing
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-lg border border-border p-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Create New Job Listing
          </h2>
          <JobForm />
        </div>
      </div>
    </main>
  );
}
