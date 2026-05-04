"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import { trendingSongs } from "@/lib/mockData";

export default function PlayerPage() {
  const song = trendingSongs[0];
  const moreFromArtist = trendingSongs.slice(1, 6);

  const [progress, setProgress] = useState(34);
  const [playing, setPlaying] = useState(true);
  const [earnings, setEarnings] = useState(3303.06);

  const totalSeconds = 222;
  const currentSeconds = Math.floor((progress / 100) * totalSeconds);
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  useEffect(() => {
    if (!playing) return;
    const step = 100 / totalSeconds;
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + step));
      setEarnings((e) => e + 0.008);
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <main className="pb-40 md:pb-28">
      <Nav />

      <section className="px-5 sm:px-8 lg:px-10 pt-8 sm:pt-10 pb-20 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16">
        <div>
          <p className="text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-5">
            Now playing
          </p>

          <h1 className="font-display text-[28px] sm:text-[40px] md:text-[52px] leading-[1.0] tracking-tight">
            {song.title}
          </h1>

          <p className="mt-5 text-[16px] sm:text-[18px] text-neutral-500">
            {song.artist}
          </p>

          <p className="mt-2 text-[12px] sm:text-[13px] text-neutral-500">
            {song.plays} plays · {song.price}
          </p>

          <div
            className="mt-10 w-full max-w-[480px] aspect-square"
            style={{
              background:
                "repeating-linear-gradient(45deg, #f5f5f5 0 24px, #ebebeb 24px 48px)",
            }}
          />

          <div className="mt-10 max-w-[480px]">
            <div className="relative h-[3px] w-full bg-neutral-200">
              <div
                className="absolute top-0 left-0 h-full"
                style={{ width: `${progress}%`, background: "#00e5ff" }}
              />
            </div>
            <div className="flex justify-between mt-3 text-[12px] text-neutral-500 tabular-nums">
              <span>{fmt(currentSeconds)}</span>
              <span>{fmt(totalSeconds)}</span>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-8 max-w-[480px]">
            <button
              className="text-[13px] sm:text-[14px] hover:opacity-70"
              style={{ color: "#00e5ff" }}
            >
              Previous
            </button>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="text-[15px] sm:text-[16px] font-medium hover:opacity-70"
              style={{ color: "#00e5ff" }}
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              className="text-[13px] sm:text-[14px] hover:opacity-70"
              style={{ color: "#00e5ff" }}
            >
              Next
            </button>
          </div>

          <div className="mt-20 max-w-[560px]">
            <p className="text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-6">
              Lyrics
            </p>
            <div className="space-y-2.5 text-[14px] sm:text-[15px] leading-relaxed text-neutral-700">
              <p>I was driving down a midnight avenue</p>
              <p>Headlights cut a shape into the rain</p>
              <p>I was thinking of the things I never said to you</p>
              <p>Of every word I dressed up as a name</p>
              <p className="text-neutral-400">&nbsp;</p>
              <p>The radio kept skipping a familiar song</p>
              <p>The kind we used to argue with the dial</p>
              <p>And every empty corner felt a mile too long</p>
              <p>And every red light held me for a while</p>
              <p className="text-neutral-400">&nbsp;</p>
              <p>So if you ever wonder where my voice is now</p>
              <p>It&apos;s living somewhere on a Shelby line</p>
              <p>Streaming for the strangers and the souls who&apos;ve found</p>
              <p>A penny worth of feeling for a dime</p>
            </div>
          </div>
        </div>

        <aside className="lg:pt-16">
          <p className="text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-6">
            More from {song.artist}
          </p>

          <ul>
            {moreFromArtist.map((s, i) => (
              <li key={s.id}>
                <Link
                  href={`/player?id=${s.id}`}
                  className="grid grid-cols-[24px_44px_1fr_56px] gap-3 items-center py-3 group"
                >
                  <span className="text-neutral-400 text-[12px] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div
                    className="w-10 h-10"
                    style={{
                      background: `hsl(${(i * 67) % 360}, 8%, ${
                        85 - (i % 5) * 5
                      }%)`,
                    }}
                  />
                  <div className="min-w-0">
                    <div className="font-medium text-[13px] truncate group-hover:text-[#00e5ff] transition-colors">
                      {s.title}
                    </div>
                    <div className="text-[11px] text-neutral-500 truncate mt-0.5">
                      {s.plays} · {s.price}
                    </div>
                  </div>
                  <span className="text-[11px] text-neutral-500 tabular-nums text-right">
                    {s.duration}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <div
        className="fixed left-0 right-0 bg-white bottom-[calc(56px+env(safe-area-inset-bottom))] md:bottom-0 z-30"
        style={{ boxShadow: "0 -1px 0 #f0f0f0" }}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 sm:py-4 grid grid-cols-[1fr_auto_1fr] sm:grid-cols-3 items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 shrink-0"
              style={{
                background:
                  "repeating-linear-gradient(45deg, #f5f5f5 0 8px, #ebebeb 8px 16px)",
              }}
            />
            <div className="min-w-0">
              <div className="font-medium text-[13px] truncate">
                {song.title}
              </div>
              <div className="text-[11px] text-neutral-500 truncate">
                {song.artist}
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="text-[14px] font-medium"
              style={{ color: "#00e5ff" }}
            >
              {playing ? "Pause" : "Play"}
            </button>
          </div>

          <div className="text-right">
            <div className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              Earned this session
            </div>
            <div
              className="font-display text-[14px] sm:text-[16px] mt-0.5 tabular-nums"
              style={{ color: "#00e5ff" }}
            >
              {earnings.toFixed(3)} SUSD
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
