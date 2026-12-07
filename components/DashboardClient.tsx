"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import bayarImg from "@/image/Bayar.webp";
import cekRiwayatImg from "@/image/CekRiwayat.webp";
import splitBillImg from "@/image/splitbill.webp";
import uangSakoeImg from "@/image/UangSakoe.webp";
import { SakoeLogo } from "@/components/SakoeLogo";

type ModalKind = "admin" | "history" | "pay" | "split" | "qr" | null;

const MODAL_CONTENT: Record<
  Exclude<ModalKind, null>,
  { title: string; subtitle: string }
> = {
  admin: {
    title: "Hubungi Admin Sakoe",
    subtitle: "Top up saldo Sakoe kamu lewat admin resmi.",
  },
  history: {
    title: "Riwayat Transaksi",
    subtitle: "Catatan transaksi terbaru akun Sakoe kamu.",
  },
  pay: {
    title: "Pembayaran Cepat",
    subtitle: "Bayar tagihan atau merchant secara instan.",
  },
  split: {
    title: "Bagi Pembayaran Kamu",
    subtitle: "Patungan tagihan bareng teman tanpa ribet.",
  },
  qr: {
    title: "Scan QR Pembayaran",
    subtitle: "Arahkan kamera ke kode QRIS merchant.",
  },
};

function subscribeUsername(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getUsernameSnapshot() {
  return window.localStorage.getItem("sakoe_username")?.trim() || "Username";
}

function getUsernameServerSnapshot() {
  return "Username";
}

export function DashboardClient() {
  const username = useSyncExternalStore(
    subscribeUsername,
    getUsernameSnapshot,
    getUsernameServerSnapshot
  );
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = (kind: Exclude<ModalKind, null>) => {
    setActiveModal(kind);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setActiveModal(null);
  };

  return (
    <>
      <header className="flex items-center justify-between px-6 sm:px-7 pt-6 pb-2">
        <SakoeLogo size="sm" />
        <Link
          href="/login"
          aria-label="Halaman Login"
          title="Masuk / Ganti Akun"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#0B43E6] transition hover:bg-[#EEF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B43E6]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
        </Link>
      </header>

      <main className="flex-1 flex flex-col">
        <section className="px-6 sm:px-7 pt-8 pb-7">
          <h1 className="text-[22px] leading-tight font-medium tracking-tight text-[#0B43E6]">
            Selamat Pagi,{" "}
            <span className="font-extrabold italic">{username}</span>
          </h1>
          <p className="mt-0.5 text-[13px] font-semibold text-[#0B43E6]">
            Gunakan uang Sakoe kamu dengan baik!
          </p>
        </section>

        <section className="flex flex-col gap-6 px-6 sm:px-7">
          {/* Hero Balance Card */}
          <div className="relative flex min-h-[148px] flex-col justify-between overflow-hidden rounded-[12px] bg-[#0B43E6] px-5 py-4">
            <div className="relative z-10 max-w-[62%]">
              <p className="text-[12.5px] font-medium text-[#FFEB1B]">
                Total uang Sakoe kamu!
              </p>
              <p className="mt-0.5 text-[29px] sm:text-[31px] leading-[1.15] font-extrabold tracking-tight text-[#FFEB1B]">
                Rp. 105.000
              </p>
              <p className="mt-3.5 mb-1.5 text-[10.5px] font-medium text-[#FFEB1B]">
                Mau tambah uang sakoe?
              </p>
              <button
                type="button"
                onClick={() => openModal("admin")}
                className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#FFEB1B] px-3 py-1 text-[11px] font-bold text-[#0B43E6] transition hover:brightness-95 active:scale-[0.98] cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
                </svg>
                <span>Hubungi Admin</span>
              </button>
            </div>
            <div className="pointer-events-none absolute right-0 bottom-0 w-[42%] max-w-[166px] translate-x-[4.6%] translate-y-[0.5%] select-none">
              <Image
                src={uangSakoeImg}
                alt=""
                aria-hidden="true"
                preload
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>
          </div>

          {/* Two-Column Feature Grid */}
          <div className="grid grid-cols-2 gap-6">
            {/* Cek Riwayat Transaksi */}
            <div className="relative flex min-h-[126px] flex-col justify-between overflow-hidden rounded-[12px] bg-[#0B43E6] p-3.5">
              <h2 className="relative z-10 text-[13.5px] leading-snug font-semibold text-[#FFEB1B]">
                Cek Riwayat
                <br />
                Transaksi
              </h2>
              <div className="pointer-events-none absolute bottom-0 left-0 w-[55%] -translate-x-[6.8%] translate-y-[1%] select-none">
                <Image
                  src={cekRiwayatImg}
                  alt=""
                  aria-hidden="true"
                  className="block h-auto w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => openModal("history")}
                className="absolute right-2 bottom-2 z-10 rounded-[6px] bg-[#FFEB1B] px-2.5 py-1 text-[9.5px] leading-none font-bold text-[#0B43E6] transition hover:brightness-95 active:scale-[0.98] cursor-pointer"
              >
                Cek Riwayat!
              </button>
            </div>

            {/* Pembayaran Cepat */}
            <div className="relative flex min-h-[126px] flex-col justify-between overflow-hidden rounded-[12px] bg-[#0B43E6] p-3.5">
              <h2 className="relative z-10 text-[13.5px] leading-snug font-semibold text-[#FFEB1B]">
                Pembayaran
                <br />
                Cepat
              </h2>
              <div className="pointer-events-none absolute right-0 bottom-0 w-[52%] translate-x-[7.3%] translate-y-[1%] select-none">
                <Image
                  src={bayarImg}
                  alt=""
                  aria-hidden="true"
                  className="block h-auto w-full"
                />
              </div>
              <button
                type="button"
                onClick={() => openModal("pay")}
                className="absolute bottom-2 left-2 z-10 rounded-[6px] bg-[#FFEB1B] px-2 py-1 text-[9px] leading-none font-bold text-[#0B43E6] transition hover:brightness-95 active:scale-[0.98] cursor-pointer"
              >
                Bayar Sekarang!
              </button>
            </div>
          </div>

          {/* Split Bill Card */}
          <div className="relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-[12px] border-[2.5px] border-[#F58200] bg-[#0B43E6] px-5 py-4">
            <div className="relative z-10 flex flex-1 flex-col justify-between max-w-[50%]">
              <h2 className="text-[15px] leading-snug font-semibold text-[#FFEB1B]">
                Bagi Pembayaran
                <br />
                Kamu!
              </h2>
              <button
                type="button"
                onClick={() => openModal("split")}
                className="mt-6 inline-flex items-center gap-1.5 self-start rounded-[7px] bg-[#FFEB1B] px-3 py-1 text-[11px] font-bold text-[#0B43E6] transition hover:brightness-95 active:scale-[0.98] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center rounded-full border-[1.5px] border-[#0B43E6] text-[8px] font-extrabold leading-none"
                >
                  Rp
                </span>
                <span>Bagi Sekarang!</span>
              </button>
            </div>
            <div className="pointer-events-none absolute right-0 bottom-0 w-[50%] max-w-[196px] translate-x-[4.2%] translate-y-[14.4%] select-none">
              <Image
                src={splitBillImg}
                alt=""
                aria-hidden="true"
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-auto px-6 sm:px-7 pt-12 pb-7">
        <nav
          aria-label="Navigasi utama"
          className="relative flex h-[60px] items-center justify-center rounded-[10px] bg-[#0B43E6] shadow-[0_8px_24px_rgba(11,67,230,0.22)]"
        >
          <button
            type="button"
            onClick={() => openModal("qr")}
            aria-label="Scan QR untuk bayar"
            className="absolute -top-7 left-1/2 flex h-[68px] w-[68px] -translate-x-1/2 items-center justify-center rounded-full border-[6px] border-[#0B43E6] bg-white text-[#0B43E6] shadow-sm transition hover:scale-105 active:scale-95 cursor-pointer"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-7 w-7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="3.5"
                y="3.5"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="currentColor"
                strokeWidth="2.6"
              />
              <rect
                x="16"
                y="3.5"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="currentColor"
                strokeWidth="2.6"
              />
              <rect
                x="3.5"
                y="16"
                width="8.5"
                height="8.5"
                rx="2.2"
                stroke="currentColor"
                strokeWidth="2.6"
              />
              <rect
                x="15.5"
                y="15.5"
                width="3.6"
                height="3.6"
                rx="0.9"
                fill="currentColor"
              />
              <rect
                x="21.4"
                y="15.5"
                width="3.6"
                height="3.6"
                rx="0.9"
                fill="currentColor"
              />
              <rect
                x="15.5"
                y="21.4"
                width="3.6"
                height="3.6"
                rx="0.9"
                fill="currentColor"
              />
              <rect
                x="21.4"
                y="20.4"
                width="3.6"
                height="4.6"
                rx="0.9"
                fill="currentColor"
              />
            </svg>
          </button>
        </nav>
      </footer>

      <dialog
        ref={dialogRef}
        aria-labelledby="sakoe-action-title"
        onCancel={() => setActiveModal(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="sakoe-dialog m-auto w-[calc(100%-2rem)] max-w-[360px] rounded-[24px] border border-[#E4ECFF] bg-white p-6 text-[#0B43E6] shadow-2xl"
      >
        {activeModal && (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="sakoe-action-title"
                  className="text-[18px] font-extrabold"
                >
                  {MODAL_CONTENT[activeModal].title}
                </h2>
                <p className="mt-1 text-[12.5px] text-[#475569]">
                  {MODAL_CONTENT[activeModal].subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup dialog"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#0B43E6] hover:bg-[#EEF3FF] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-5">
              {activeModal === "admin" && (
                <div className="space-y-3 rounded-[16px] bg-[#F4F7FC] p-4 text-[13px] text-[#0B2265]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#475569]">WhatsApp Admin</span>
                    <span className="font-bold text-[#0B43E6]">
                      +62 812-3456-7890
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#475569]">Jam Operasional</span>
                    <span className="font-semibold">08.00 – 21.00 WIB</span>
                  </div>
                </div>
              )}

              {activeModal === "history" && (
                <ul className="space-y-2.5">
                  {[
                    { label: "Kantin Kampus", time: "Hari ini, 09:15", amount: "- Rp. 15.000", out: true },
                    { label: "Top Up Admin", time: "Kemarin, 14:20", amount: "+ Rp. 50.000", out: false },
                    { label: "Patungan Kopi", time: "2 hari lalu", amount: "- Rp. 10.000", out: true },
                  ].map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between rounded-[14px] bg-[#F4F7FC] px-3.5 py-2.5 text-[13px]"
                    >
                      <div>
                        <p className="font-bold text-[#0B2265]">{item.label}</p>
                        <p className="text-[11px] text-[#64748B]">{item.time}</p>
                      </div>
                      <span
                        className={`font-extrabold ${
                          item.out ? "text-[#DC2626]" : "text-[#15803D]"
                        }`}
                      >
                        {item.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {activeModal === "pay" && (
                <div className="space-y-3 rounded-[16px] bg-[#F4F7FC] p-4 text-[13px] text-[#0B2265]">
                  <p>
                    Saldo tersedia:{" "}
                    <span className="font-extrabold text-[#0B43E6]">
                      Rp. 105.000
                    </span>
                  </p>
                  <p className="text-[12px] text-[#475569]">
                    Pilih merchant atau masukkan nominal pembayaran cepat di
                    sini setelah terhubung dengan backend Sakoe.
                  </p>
                </div>
              )}

              {activeModal === "split" && (
                <div className="space-y-2.5 rounded-[16px] border border-[#F58200]/30 bg-[#FFF7ED] p-4 text-[13px] text-[#0B2265]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#475569]">Estimasi per orang</span>
                    <span className="font-extrabold text-[#0B43E6]">
                      Rp. 10.000
                    </span>
                  </div>
                  <p className="text-[12px] text-[#64748B]">
                    Bagikan tagihan otomatis ke sesama pengguna Sakoe dalam
                    hitungan detik.
                  </p>
                </div>
              )}

              {activeModal === "qr" && (
                <div className="flex flex-col items-center rounded-[18px] bg-[#0B43E6] p-6 text-center text-[#FFEB1B]">
                  <div className="flex h-32 w-32 items-center justify-center rounded-[16px] border-2 border-dashed border-[#FFEB1B]/80 bg-white/10">
                    <span className="text-[12px] font-bold">
                      Area Kamera QR
                    </span>
                  </div>
                  <p className="mt-3 text-[12px] text-white/90">
                    Siap memindai kode QR pembayaran Sakoe &amp; QRIS.
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={closeModal}
              className="mt-5 h-11 w-full rounded-full bg-[#0B43E6] text-[14px] font-bold text-[#FFEB1B] transition hover:bg-[#0834B8] cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
