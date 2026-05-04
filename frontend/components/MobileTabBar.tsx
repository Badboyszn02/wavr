"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Tab = { href: string; label: string; hash: string };

const tabs: Tab[] = [
  { href: "/", label: "Home", hash: "" },
  { href: "/artists", label: "Artists", hash: "" },
  { href: "/#core", label: "How it works", hash: "#core" },
];

function normalize(p: string) {
  if (p === "/") return "/";
  return p.endsWith("/") ? p.slice(0, -1) : p;
}

export default function MobileTabBar() {
  const rawPathname = usePathname();
  const pathname = normalize(rawPathname);
  const [hash, setHash] = useState("");

  useEffect(() => {
    const read = () =>
      setHash(typeof window !== "undefined" ? window.location.hash : "");
    read();
    window.addEventListener("hashchange", read);
    window.addEventListener("popstate", read);
    return () => {
      window.removeEventListener("hashchange", read);
      window.removeEventListener("popstate", read);
    };
  }, [rawPathname]);

  const isActive = (t: Tab) => {
    if (t.hash) return pathname === "/" && hash === t.hash;
    if (t.href === "/") return pathname === "/" && !hash;
    return pathname === t.href;
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white pb-[env(safe-area-inset-bottom)]"
      style={{ boxShadow: "0 -1px 0 #f0f0f0" }}
    >
      <div className="grid grid-cols-3">
        {tabs.map((t) => {
          const active = isActive(t);
          return (
            <Link
              key={t.label}
              href={t.href}
              onClick={() => setHash(t.hash)}
              className="py-3.5 text-center text-[12px] font-medium transition-colors"
              style={{ color: active ? "#00e5ff" : "#0a0a0a" }}
            >
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
