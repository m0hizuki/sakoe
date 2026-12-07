import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";
import { MobileShell } from "@/components/MobileShell";

export const metadata: Metadata = {
  title: "Login — Sakoe",
  description: "Masuk ke akun Sakoe kamu.",
};

export default function LoginPage() {
  return (
    <MobileShell>
      <LoginForm />
    </MobileShell>
  );
}
