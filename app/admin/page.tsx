import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { MobileShell } from "@/components/MobileShell";

export default function AdminPage() {
  return (
    <MobileShell>
      <AdminDashboardClient />
    </MobileShell>
  );
}