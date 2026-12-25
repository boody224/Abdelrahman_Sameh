import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, isValidAdminSession } from "@/lib/admin-auth";
import { AdminPanel } from "@/components/AdminPanel";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminPage() {
  const cookieStore = await cookies();
  if (!isValidAdminSession(cookieStore.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
  return <AdminPanel />;
}
