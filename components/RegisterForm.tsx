"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { NotchedInput } from "@/components/NotchedInput";
import { SakoeLogo } from "@/components/SakoeLogo";

export function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const confirmError =
    passwordConfirm.length > 0 && passwordConfirm !== password
      ? "Konfirmasi password tidak cocok dengan password."
      : "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity() || confirmError) return;

    window.localStorage.setItem(
      "sakoe_username",
      username.trim() || "Username"
    );
    router.push("/");
  };

  return (
    <main className="flex-1 flex flex-col justify-center px-8 py-12">
      <div className="mx-auto w-full max-w-[330px]">
        <SakoeLogo size="lg" className="mx-auto" />
        <p className="mt-2 text-right text-[13.5px] font-medium text-[#0B43E6]">
          Selamat Datang Kawan!
        </p>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
          <NotchedInput
            id="register-email"
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            enterKeyHint="next"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            defaultErrorText="Masukkan alamat email yang valid (contoh: kamu@email.com)."
          />

          <NotchedInput
            id="register-username"
            name="username"
            label="Username"
            type="text"
            autoComplete="username"
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            enterKeyHint="next"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            defaultErrorText="Masukkan username yang diinginkan."
          />

          <NotchedInput
            id="register-password"
            name="password"
            label="Password"
            isPassword
            autoComplete="new-password"
            minLength={8}
            enterKeyHint="next"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            defaultErrorText="Password minimal 8 karakter."
          />

          <NotchedInput
            id="register-password-confirm"
            name="passwordConfirm"
            label="Password Confirm"
            isPassword
            autoComplete="new-password"
            minLength={8}
            enterKeyHint="done"
            required
            customError={confirmError}
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            defaultErrorText="Ulangi password minimal 8 karakter."
          />

          <div className="my-1 flex items-center gap-3" aria-hidden="true">
            <span className="h-[1.5px] flex-1 bg-[#0B43E6]/75" />
            <span className="text-[11px] font-bold text-[#0B43E6]">OR</span>
            <span className="h-[1.5px] flex-1 bg-[#0B43E6]/75" />
          </div>

          <p className="text-center text-[10.5px] italic text-[#0B43E6]">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-bold hover:underline">
              Login disini
            </Link>
          </p>

          <button
            type="submit"
            className="mt-2 mx-auto h-[46px] w-[74%] rounded-full bg-[#0B43E6] text-[20px] font-extrabold tracking-tight text-[#FFEB1B] transition hover:bg-[#0834B8] active:scale-[0.98] cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </main>
  );
}
