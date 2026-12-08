"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import avatarUserImg from "@/image/AvatarUser.png";
import maskotBerhasilImg from "@/image/MaskotBerhasil.png";
import uangSakoeImg from "@/image/UangSakoe.webp";
import { NotchedInput } from "@/components/NotchedInput";
import { topUpUser, type User } from "@/lib/api";
import { formatRupiah } from "@/lib/format";

// perkiraan sementara
const MIN_TOPUP = 1000;
const MAX_TOPUP = 10_000_000;
const MAX_FILE_MB = 5;

interface AdminTopUpFormProps {
  user: User;
  onBack: () => void;
  onFinish: () => void;
}

export function AdminTopUpForm({ user, onBack, onFinish }: AdminTopUpFormProps) {
  const [amount, setAmount] = useState("");
  const [proof, setProof] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const amountNumber = Number(amount);
  const amountError =
    amount === ""
      ? ""
      : amountNumber < MIN_TOPUP
        ? `Minimal top up ${formatRupiah(MIN_TOPUP)}.`
        : amountNumber > MAX_TOPUP
          ? `Maksimal top up ${formatRupiah(MAX_TOPUP)}.`
          : "";

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFormError("");
    if (!file) {
      setProof(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setProof(null);
      setFormError("Bukti pembayaran harus berupa gambar (JPG, PNG, dll).");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setProof(null);
      setFormError(`Ukuran gambar maksimal ${MAX_FILE_MB} MB.`);
      return;
    }
    setProof(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    if (!e.currentTarget.checkValidity()) return;
    if (!proof) {
      setFormError("Upload bukti pembayaran terlebih dahulu.");
      return;
    }

    setFormError("");
    setSubmitting(true);
    try {
      await topUpUser({ userId: user.id, amount: amountNumber, proof });
      setDone(true);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Top up gagal. Coba lagi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-6 sm:px-7 py-10">
        <div className="w-[78%] max-w-[330px]">
          <h1 className="text-[28px] leading-[1.1] font-extrabold text-[#0B43E6]">
            Top Up
            <br />
            Berhasil
          </h1>
          <Image
            src={maskotBerhasilImg}
            alt=""
            aria-hidden="true"
            priority
            className="mt-1 h-auto w-full select-none"
          />
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="mt-6 rounded-full border-2 border-[#0B43E6] px-5 py-1.5 text-[12px] font-bold text-[#0B43E6] hover:bg-[#EEF3FF] cursor-pointer"
        >
          Kembali Ke Dashboard
        </button>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col px-6 sm:px-7 pt-6 pb-8">
      <button
        type="button"
        onClick={onBack}
        disabled={submitting}
        aria-label="Kembali"
        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B43E6] text-[#0B43E6] hover:bg-[#EEF3FF] disabled:opacity-50 cursor-pointer"
      >
        ←
      </button>

      <div className="mt-4 flex items-center gap-3">
        <Image
          src={avatarUserImg}
          alt=""
          className="h-10 w-10 rounded-full object-cover"
        />
        <div>
          <p className="text-[13px] font-extrabold text-[#0B43E6]">
            #{user.username}
          </p>
          <p className="text-[10px] text-[#475569]">Id: {user.id}</p>
        </div>
      </div>

      <p className="mt-6 text-right text-[34px] leading-[1.05] font-extrabold text-[#0B43E6]">
        Saldo
        <br />
        {formatRupiah(user.balance)}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
        <NotchedInput
          id="admin-topup-amount"
          name="amount"
          label="Jumlah Top Up"
          inputMode="numeric"
          autoComplete="off"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
          customError={amountError}
          defaultErrorText="Masukkan jumlah top up."
        />

        <div className="relative flex min-h-[112px] flex-col justify-between overflow-hidden rounded-[12px] bg-[#0B43E6] p-4">
          <h2 className="relative z-10 max-w-[60%] text-[15px] leading-snug font-semibold text-[#FFEB1B]">
            Masukan Bukti Pembayaran
          </h2>
          <div className="pointer-events-none absolute right-0 bottom-0 w-[44%] translate-x-[4%] select-none">
            <Image
              src={uangSakoeImg}
              alt=""
              aria-hidden="true"
              className="block h-auto w-full"
            />
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={submitting}
            className="relative z-10 mt-4 max-w-[58%] self-start truncate rounded-[7px] bg-[#FFEB1B] px-3 py-1 text-[10.5px] font-bold text-[#0B43E6] hover:brightness-95 disabled:opacity-60 cursor-pointer"
          >
            {proof ? proof.name : "Upload Bukti Pembayaran"}
          </button>
        </div>

        {formError && (
          <p role="alert" className="px-1 text-[12px] font-medium text-[#DC2626]">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="self-end rounded-full border-2 border-[#0B43E6] px-4 py-1 text-[12px] font-bold text-[#0B43E6] hover:bg-[#EEF3FF] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {submitting ? "Memproses..." : "Konfirmasi"}
        </button>
      </form>
    </main>
  );
}