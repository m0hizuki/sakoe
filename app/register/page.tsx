import type { Metadata } from "next";
import { MobileShell } from "@/components/MobileShell";
import { RegisterForm } from "@/components/RegisterForm";

export const metadata: Metadata = {
  title: "Register — Sakoe",
  description: "Daftar akun Sakoe baru.",
};

export default function RegisterPage() {
  return (
    <MobileShell>
      <RegisterForm />
    </MobileShell>
  );
}
