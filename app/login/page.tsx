import AdminLoginForm from "@/components/AdminLoginForm";

export const metadata = {
  title: "Admin Login - Quickhire",
  description: "Login to Quickhire admin panel",
};

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg border border-border shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Quickhire</h1>
            <p className="text-muted-foreground">Admin Panel</p>
          </div>

          <AdminLoginForm />

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Demo credentials:</p>
            <p className="font-mono text-xs mt-1">email: admin@gmail.com</p>
            <p className="font-mono text-xs">Password: 12345678</p>
          </div>
        </div>
      </div>
    </main>
  );
}
