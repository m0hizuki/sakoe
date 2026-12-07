import { DashboardClient } from "@/components/DashboardClient";
import { MobileShell } from "@/components/MobileShell";

export default function Home() {
  return (
    <MobileShell>
      <DashboardClient />
    </MobileShell>
  );
}
