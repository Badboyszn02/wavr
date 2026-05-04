"use client";

import Link from "next/link";
import Nav from "@/components/Nav";
import { dashboardSongs, recentPayouts } from "@/lib/mockData";
import { shortAddress, useWallet } from "@/lib/wallet";

export default function DashboardPage() {
  const { wallet, hydrated, connect } = useWallet();

  return (
    <main>
      <Nav />

      {!hydrated ? null : !wallet ? (
        <DashboardGate onConnect={connect} />
      ) : (
        <DashboardContent wallet={wallet} />
      )}
    </main>
  );
}

function DashboardGate({ onConnect }: { onConnect: () => void }) {
  return (
    <section className="px-5 sm:px-8 lg:px-10 pt-20 sm:pt-28 pb-32 max-w-[860px] mx-auto">
      <p
        className="text-[13px] sm:text-[14px] font-bold tracking-[0.3em] uppercase mb-7"
        style={{ color: "#00e5ff" }}
      >
        Powered by Shelby
      </p>

      <h1 className="font-display text-[24px] sm:text-[32px] md:text-[42px] leading-[1.0] tracking-tight">
        What is wavr
      </h1>

      <p className="mt-7 text-[14px] sm:text-[16px] text-neutral-600 max-w-xl leading-relaxed">
        A music platform built on Shelby. Artists upload once, set a
        subscription price for their catalog, and keep 95% of every payment.
        Fans subscribe directly to the artists they love.
      </p>

      <div className="mt-10">
        <button
          onClick={onConnect}
          className="text-[14px] sm:text-[15px] font-medium px-7 sm:px-9 py-4"
          style={{ background: "#00e5ff", color: "#000" }}
        >
          Connect wallet
        </button>
      </div>

      <p className="mt-8 text-[13px] text-neutral-500">
        New here?{" "}
        <Link href="/upload" className="underline hover:no-underline">
          Upload a track
        </Link>
        .
      </p>
    </section>
  );
}

function DashboardContent({ wallet }: { wallet: string }) {
  return (
    <section className="px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 pb-24 max-w-[1400px] mx-auto">
      <h1 className="font-display text-[24px] sm:text-[32px] md:text-[42px] leading-[1.0] tracking-tight">
        Your dashboard
      </h1>

      <p className="mt-5 text-[13px] sm:text-[14px] text-neutral-500 tabular-nums">
        {shortAddress(wallet)} · Daisy Holland
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mt-16 sm:mt-20">
        <Stat label="Earned this month" value="9,481.62" suffix="SUSD" />
        <Stat label="Streams this month" value="1.18M" />
        <Stat label="Songs uploaded" value="08" />
        <Stat label="Wallet balance" value="14,206.40" suffix="SUSD" />
      </div>

      <div className="mt-20 sm:mt-24">
        <h2 className="font-display text-[20px] sm:text-[24px] tracking-tight mb-8">
          Your songs
        </h2>

        <div className="overflow-x-auto -mx-5 sm:mx-0">
          <div className="min-w-[760px] px-5 sm:px-0">
            <div className="grid grid-cols-[1.6fr_0.8fr_0.8fr_1fr_0.9fr_0.7fr_0.6fr] gap-5 text-[11px] tracking-[0.2em] uppercase text-neutral-400 pb-3">
              <span>Title</span>
              <span className="text-right">Streams</span>
              <span className="text-right">Earned</span>
              <span>Price model</span>
              <span>Uploaded</span>
              <span>Status</span>
              <span></span>
            </div>

            <ul>
              {dashboardSongs.map((s) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[1.6fr_0.8fr_0.8fr_1fr_0.9fr_0.7fr_0.6fr] gap-5 items-center py-4 text-[13px]"
                >
                  <span className="font-medium truncate">{s.title}</span>
                  <span className="tabular-nums text-neutral-700 text-right">
                    {s.streams}
                  </span>
                  <span className="tabular-nums text-neutral-700 text-right">
                    {s.earned} SUSD
                  </span>
                  <span className="text-neutral-600 truncate">
                    {s.priceModel}
                  </span>
                  <span className="tabular-nums text-neutral-500">
                    {s.date}
                  </span>
                  <span
                    className="capitalize"
                    style={{
                      color: s.status === "live" ? "#00e5ff" : "#a3a3a3",
                    }}
                  >
                    {s.status}
                  </span>
                  <Link
                    href="#"
                    className="text-right"
                    style={{ color: "#00e5ff" }}
                  >
                    Manage
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-20 sm:mt-24">
        <h2 className="font-display text-[20px] sm:text-[24px] tracking-tight mb-8">
          Recent payouts
        </h2>

        <ul>
          {recentPayouts.map((p) => (
            <li
              key={p.date}
              className="grid grid-cols-[1fr_1.2fr_0.8fr] gap-4 items-center py-3.5 text-[13px]"
            >
              <span className="tabular-nums text-neutral-700">{p.date}</span>
              <span className="font-display text-[15px] sm:text-[16px] tabular-nums">
                {p.amount}
              </span>
              <span
                className="capitalize text-right text-[12px] sm:text-[13px]"
                style={{ color: "#00e5ff" }}
              >
                {p.status}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 sm:mt-24 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
        <button
          className="text-[14px] sm:text-[15px] font-medium px-9 py-4 self-start"
          style={{ background: "#00e5ff", color: "#000" }}
        >
          Withdraw earnings
        </button>
        <span className="text-[13px] sm:text-[14px] text-neutral-600">
          Withdrawable balance:{" "}
          <span className="font-display text-[16px] sm:text-[18px] tabular-nums text-black">
            14,206.40 SUSD
          </span>
        </span>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: string;
  suffix?: string;
}) {
  return (
    <div>
      <div className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-neutral-400 mb-3">
        {label}
      </div>
      <div className="font-display text-[24px] sm:text-[28px] md:text-[32px] leading-none tabular-nums">
        {value}
        {suffix && (
          <span className="text-[12px] sm:text-[13px] text-neutral-400 ml-2">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
