import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { trendingSongs } from "@/lib/mockData";

export default function HomePage() {
  return (
    <main>
      <Nav />

      <section className="px-5 sm:px-8 lg:px-10 pt-12 sm:pt-20 pb-16 sm:pb-24 max-w-[1400px] mx-auto">
        <p
          className="text-[13px] sm:text-[14px] font-bold tracking-[0.3em] uppercase mb-7 sm:mb-10"
          style={{ color: "#00e5ff" }}
        >
          Powered by Shelby
        </p>

        <h1 className="font-display text-[26px] sm:text-[34px] md:text-[44px] lg:text-[56px] leading-[1.0] tracking-tight max-w-4xl">
          Music where artists keep everything
        </h1>

        <p className="mt-7 sm:mt-9 text-[14px] sm:text-[15px] text-neutral-700 max-w-xl leading-relaxed">
          Subscribe to the artists you love. They keep 95% of every payment.
        </p>

        <div className="mt-10 sm:mt-12">
          <Link
            href="/upload"
            className="inline-block text-[14px] sm:text-[15px] font-medium px-7 sm:px-9 py-4"
            style={{ background: "#00e5ff", color: "#000" }}
          >
            Upload your music
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-6 sm:gap-12 mt-16 sm:mt-24 max-w-3xl">
          <div>
            <div className="font-display text-[24px] sm:text-[30px] leading-none">
              95%
            </div>
            <p className="mt-3 text-neutral-600 text-[12px] sm:text-[14px]">
              To the artist
            </p>
          </div>
          <div>
            <div className="font-display text-[24px] sm:text-[30px] leading-none">
              5%
            </div>
            <p className="mt-3 text-neutral-600 text-[12px] sm:text-[14px]">
              To the platform
            </p>
          </div>
          <div>
            <div className="font-display text-[24px] sm:text-[30px] leading-none">
              $0
            </div>
            <p className="mt-3 text-neutral-600 text-[12px] sm:text-[14px]">
              To upload
            </p>
          </div>
        </div>
      </section>

      <section
        id="core"
        className="px-5 sm:px-8 lg:px-10 py-16 sm:py-24 max-w-[1100px] mx-auto scroll-mt-20"
      >
        <p
          className="text-[13px] sm:text-[14px] font-bold tracking-[0.3em] uppercase mb-7 sm:mb-10"
          style={{ color: "#00e5ff" }}
        >
          The core idea
        </p>

        <h2 className="font-display text-[20px] sm:text-[24px] md:text-[30px] leading-[1.15] tracking-tight">
          A music platform where artists own everything they upload, set their
          own rules, and keep 95% of every payment.
        </h2>

        <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-7 text-[14px] sm:text-[15px] text-neutral-700 leading-relaxed max-w-2xl">
          <p>
            Artists upload to Shelby once and own the file forever. They pay
            only the one-time gas fee. wavr charges nothing to host.
          </p>

          <p>
            Each artist sets one subscription price for their entire catalog.
            Per track they can choose: included in the subscription, pay once
            to own, or free.
          </p>

          <p>
            Listeners subscribe directly to the artists they love — not to a
            platform. Each subscription gives unlimited streaming of everything
            that artist has uploaded, and everything they will upload.
          </p>

          <p>
            95% of every payment goes to the artist&apos;s wallet in
            ShelbyUSD. 5% stays with wavr. That is the only money on the
            platform.
          </p>
        </div>
      </section>

      <section
        id="trending"
        className="px-5 sm:px-8 lg:px-10 py-16 sm:py-20 max-w-[1400px] mx-auto"
      >
        <div className="flex justify-between items-baseline mb-10 sm:mb-14">
          <h2 className="font-display text-[22px] sm:text-[26px] md:text-[32px] leading-none tracking-tight">
            Trending now
          </h2>
          <Link
            href="/artists"
            className="text-[13px] sm:text-[14px]"
            style={{ color: "#00e5ff" }}
          >
            Browse all →
          </Link>
        </div>

        <ul>
          {trendingSongs.map((s, i) => (
            <li key={s.id}>
              <Link
                href={`/player?id=${s.id}`}
                className="grid grid-cols-[28px_44px_1fr_70px] sm:grid-cols-[36px_48px_1fr_120px_100px_56px] gap-3 sm:gap-5 items-center py-3 sm:py-3.5 group"
              >
                <span className="text-neutral-400 text-[12px] sm:text-[13px] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className="w-11 h-11 sm:w-12 sm:h-12"
                  style={{
                    background: `hsl(${(i * 47) % 360}, 8%, ${
                      85 - (i % 5) * 4
                    }%)`,
                  }}
                />

                <div className="min-w-0">
                  <div className="font-medium text-[14px] sm:text-[15px] truncate group-hover:text-[#00e5ff] transition-colors">
                    {s.title}
                  </div>
                  <div className="text-[12px] sm:text-[13px] text-neutral-500 truncate mt-0.5">
                    {s.artist}
                  </div>
                </div>

                <span className="hidden sm:inline text-[13px] text-neutral-600 tabular-nums">
                  {s.plays} plays
                </span>
                <span className="hidden sm:inline text-[13px] text-neutral-600 tabular-nums">
                  {s.price}
                </span>
                <span className="text-[12px] sm:text-[13px] text-neutral-500 tabular-nums text-right">
                  {s.duration}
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
