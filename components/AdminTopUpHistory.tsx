"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import avatarUserImg from "@/image/AvatarUser.png";
import { getTopUpHistory, type TopUp, type TopUpRange } from "@/lib/api";
import { formatDate, formatRupiah, formatTime } from "@/lib/format";

interface HistoryResult {
  key: string;
  items: TopUp[];
  hasNext: boolean;
}

const pillClass =
  "rounded-full border-2 border-[#0B43E6] bg-white px-3 py-1 text-[11px] font-bold text-[#0B43E6] focus:outline-none focus:ring-2 focus:ring-[#0B43E6]/20";

export function AdminTopUpHistory({ onBack }: { onBack: () => void }) {
  const [date, setDate] = useState("");
  const [range, setRange] = useState<TopUpRange>("week");
  const [page, setPage] = useState(0);
  const [result, setResult] = useState<HistoryResult | null>(null);

  // key menandai hasil ini milik query yang mana
  const key = `${date}|${range}|${page}`;
  const loading = result?.key !== key;

  useEffect(() => {
    let cancelled = false;
    getTopUpHistory({ date: date || undefined, range, page }).then((res) => {
      if (!cancelled) setResult({ key, ...res });
    });
    return () => {
      cancelled = true;
    };
  }, [date, range, page, key]);

  const items = result?.items ?? [];
  const hasNext = result?.hasNext ?? false;

  return (
    <main className="flex-1 flex flex-col px-6 sm:px-7 pt-6 pb-8">
      <button
        type="button"
        onClick={onBack}
        aria-label="Kembali"
        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0B43E6] text-[#0B43E6] hover:bg-[#EEF3FF] cursor-pointer"
      >
        ←
      </button>

      <h1 className="mt-10 text-[22px] leading-tight font-extrabold text-[#0B43E6]">
        Cek Riwayat
        <br />
        Top Up Pengguna
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <input
          type="date"
          aria-label="Filter tanggal"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setPage(0);
          }}
          className={pillClass}
        />
        <select
          aria-label="Filter rentang waktu"
          value={range}
          disabled={date !== ""}
          onChange={(e) => {
            setRange(e.target.value as TopUpRange);
            setPage(0);
          }}
          className={`${pillClass} disabled:opacity-50`}
        >
          <option value="week">Minggu Terakhir</option>
          <option value="month">Bulan Terakhir</option>
          <option value="all">Semua</option>
        </select>
        {date !== "" && (
          <button
            type="button"
            onClick={() => {
              setDate("");
              setPage(0);
            }}
            className="text-[11px] font-bold italic text-[#0B43E6] hover:underline cursor-pointer"
          >
            Hapus tanggal
          </button>
        )}
      </div>

      <div className="mt-6 flex-1">
        {loading ? (
          <p className="mt-10 text-center text-[13px] text-[#64748B]">
            Memuat riwayat...
          </p>
        ) : items.length === 0 ? (
          <p className="mt-10 text-center text-[13px] italic text-[#94A3B8]">
            Belum ada riwayat top up.
          </p>
        ) : (
          <ul className="flex flex-col gap-4">
            {items.map((t) => (
              <li key={t.id} className="flex items-center justify-between px-1">
                <div className="flex items-center gap-3">
                  <Image
                    src={avatarUserImg}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[13px] font-extrabold text-[#0B43E6]">
                      #{t.username}
                    </p>
                    <p className="text-[10px] text-[#475569]">Id: {t.userId}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[13px] font-extrabold text-[#0B43E6]">
                    {formatRupiah(t.amount)}
                  </p>
                  <p className="text-[10px] text-[#475569]">
                    {formatTime(t.createdAt)}
                  </p>
                  <p className="text-[9px] text-[#94A3B8]">
                    {formatDate(t.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0 || loading}
          className="rounded-full border-2 border-[#0B43E6] px-4 py-1 text-[11px] font-bold text-[#0B43E6] hover:bg-[#EEF3FF] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={() => setPage((p) => p + 1)}
          disabled={!hasNext || loading}
          className="rounded-full border-2 border-[#0B43E6] px-4 py-1 text-[11px] font-bold text-[#0B43E6] hover:bg-[#EEF3FF] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
        </button>
      </div>
    </main>
  );
}