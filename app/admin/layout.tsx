import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background overflow-hidden">
      {/* <AdminSidebar /> */}
      <main className="flex-1 w-full overflow-y-auto pt-20 md:pt-0">
        {children}
      </main>
    </div>
  );
}
