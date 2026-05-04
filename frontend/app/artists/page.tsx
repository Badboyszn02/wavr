import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { mockArtists } from "@/lib/mockData";

export default function ArtistsPage() {
  return (
    <main>
      <Nav />

      <section className="px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 pb-12 max-w-[1400px] mx-auto">
        <p
          className="text-[13px] sm:text-[14px] font-bold tracking-[0.3em] uppercase mb-7 sm:mb-10"
          style={{ color: "#00e5ff" }}
        >
          Independent · Subscription based
        </p>

        <h1 className="font-display text-[24px] sm:text-[32px] md:text-[42px] leading-[1.0] tracking-tight">
          Artists on wavr
        </h1>

        <p className="mt-6 text-[14px] sm:text-[16px] text-neutral-600 max-w-2xl leading-relaxed">
          Every artist here owns their masters, sets their own subscription
          price, and is paid in ShelbyUSD direct to their wallet.
        </p>
      </section>

      <section className="px-5 sm:px-8 lg:px-10 pb-24 max-w-[1400px] mx-auto">
        <div className="hidden md:grid grid-cols-[36px_56px_1.4fr_1fr_0.9fr_0.6fr_0.9fr] gap-5 text-[11px] tracking-[0.2em] uppercase text-neutral-400 pb-5">
          <span></span>
          <span></span>
          <span>Artist</span>
          <span>Genre</span>
          <span className="text-right">Monthly listeners</span>
          <span className="text-right">Songs</span>
          <span className="text-right">Subscription</span>
        </div>

        <ul>
          {mockArtists.map((a, i) => (
            <li key={a.handle}>
              <Link
                href="#"
                className="grid grid-cols-[28px_52px_1fr_auto] md:grid-cols-[36px_56px_1.4fr_1fr_0.9fr_0.6fr_0.9fr] gap-3 md:gap-5 items-center py-4 md:py-5 group"
              >
                <span className="text-neutral-400 text-[12px] sm:text-[13px] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className="w-12 h-12 md:w-14 md:h-14"
                  style={{
                    background: `hsl(${(i * 53) % 360}, 8%, ${
                      85 - (i % 5) * 4
                    }%)`,
                  }}
                />

                <div className="min-w-0">
                  <div className="font-display text-[16px] sm:text-[18px] truncate group-hover:text-[#00e5ff] transition-colors">
                    {a.name}
                  </div>
                  <div className="text-[12px] text-neutral-500 truncate mt-0.5">
                    {a.city} · {a.genre}
                  </div>
                </div>

                <span className="hidden md:block text-[13px] text-neutral-700 truncate">
                  {a.genre}
                </span>

                <span className="hidden md:block text-[13px] text-neutral-700 tabular-nums text-right">
                  {a.monthlyListeners}
                </span>

                <span className="hidden md:block text-[13px] text-neutral-500 tabular-nums text-right">
                  {a.songCount}
                </span>

                <span
                  className="text-[12px] md:text-[13px] tabular-nums text-right font-medium"
                  style={{ color: "#00e5ff" }}
                >
                  <span className="md:hidden text-neutral-500 font-normal">
                    {a.monthlyListeners} ·{" "}
                  </span>
                  {a.subscriptionPrice}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  );
}
