"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import avatarUserImg from "@/image/AvatarUser.png";
import { NotchedInput } from "@/components/NotchedInput";
import {
  getUserTransactions,
  searchUserById,
  type Transaction,
  type User,
} from "@/lib/api";
import { formatRupiah } from "@/lib/format";

type Status = "idle" | "loading" | "found" | "notfound";

export function AdminTransactionHistory({ onBack }: { onBack: () => void }) {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const requestId = useRef(0);

  const handleIdChange = async (value: string) => {
    setUserId(value);
    const id = value.trim();
    const current = ++requestId.current;

    if (!id) {
      setUser(null);
      setTransactions([]);
      setStatus("idle");
      return;
    }

    setStatus("loading");
    const found = await searchUserById(id);
    if (current !== requestId.current) return;
    if (!found) {
      setUser(null);
      setTransactions([]);
      setStatus("notfound");
      return;
    }

    const list = await getUserTransactions(found.id);
    if (current !== requestId.current) return;
    setUser(found);
    setTransactions(list);
    setStatus("found");
  };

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
        Transaksi Pengguna
      </h1>

      <div className="mt-6">
        <NotchedInput
          id="admin-history-user-id"
          name="userId"
          label="Id Pengguna"
          inputMode="numeric"
          autoComplete="off"
          value={userId}
          onChange={(e) => handleIdChange(e.target.value)}
        />
      </div>

      <div className="mt-4">
        {status === "idle" && (
          <p className="mt-10 text-center text-[13px] italic text-[#94A3B8]">
            Input Id Pengguna untuk melihat riwayat
          </p>
        )}

        {status === "loading" && (
          <p className="mt-6 text-center text-[13px] text-[#64748B]">
            Mencari pengguna...
          </p>
        )}

        {status === "notfound" && (
          <p className="mt-6 text-center text-[13px] font-semibold text-[#DC2626]">
            Id pengguna tidak ditemukan.
          </p>
        )}

        {status === "found" && user && (
          <>
            <div className="flex items-center gap-3 px-1">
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

            {transactions.length === 0 ? (
              <p className="mt-8 text-center text-[13px] italic text-[#94A3B8]">
                Belum ada transaksi.
              </p>
            ) : (
              <ul className="mt-5 flex flex-col gap-3">
                {transactions.map((t) => (
                  <li
                    key={t.id}
                    className="flex items-center justify-between rounded-[10px] border-2 border-[#0B43E6] px-3 py-2"
                  >
                    <div>
                      <p className="text-[12px] font-extrabold text-[#0B43E6]">
                        #{t.label}
                      </p>
                      <p className="text-[9.5px] text-[#475569]">
                        receive id: {t.receiverId}
                      </p>
                    </div>
                    <span className="text-[13px] font-extrabold text-[#0B43E6]">
                      {formatRupiah(t.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}