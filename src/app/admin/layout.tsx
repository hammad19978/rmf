import { getSession } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {session && <AdminSidebar />}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
