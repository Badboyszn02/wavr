"use client";

import Link from "next/link";
import { shortAddress, useWallet } from "@/lib/wallet";

export default function Nav() {
  const { wallet, hydrated, connect, disconnect } = useWallet();

  return (
    <nav className="flex items-center justify-between px-5 sm:px-8 lg:px-10 py-5 max-w-[1400px] mx-auto gap-4">
      <Link
        href="/"
        className="font-display text-xl sm:text-2xl tracking-tight lowercase shrink-0"
      >
        wavr
      </Link>

      <div className="hidden md:flex items-center gap-8 lg:gap-10 text-[14px] text-neutral-700">
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <Link href="/artists" className="hover:text-black transition-colors">
          Artists
        </Link>
        <Link href="/#core" className="hover:text-black transition-colors">
          How it works
        </Link>
      </div>

      {hydrated && wallet ? (
        <button
          onClick={disconnect}
          className="text-[12px] sm:text-[13px] font-medium px-3 sm:px-5 py-2.5 tabular-nums hover:opacity-70 shrink-0"
          style={{ background: "#00e5ff", color: "#000" }}
          title="Click to disconnect"
        >
          {shortAddress(wallet)}
        </button>
      ) : (
        <button
          onClick={connect}
          className="text-[13px] sm:text-[14px] font-medium px-4 sm:px-6 py-2.5 shrink-0"
          style={{ background: "#00e5ff", color: "#000" }}
        >
          Connect wallet
        </button>
      )}
    </nav>
  );
}
