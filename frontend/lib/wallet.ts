"use client";

import { useEffect, useState } from "react";

const KEY = "wavr_wallet";
const EVENT = "wavr-wallet-changed";

export function getWallet(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(KEY);
}

export function connectWallet(): string {
  const bytes = new Uint8Array(20);
  crypto.getRandomValues(bytes);
  const addr =
    "0x" +
    Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  window.localStorage.setItem(KEY, addr);
  window.dispatchEvent(new Event(EVENT));
  return addr;
}

export function disconnectWallet(): void {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function shortAddress(addr: string): string {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

export function useWallet() {
  const [wallet, setWallet] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setWallet(getWallet());
    setHydrated(true);
    const handler = () => setWallet(getWallet());
    window.addEventListener(EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  return {
    wallet,
    hydrated,
    connect: connectWallet,
    disconnect: disconnectWallet,
  };
}
