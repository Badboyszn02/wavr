"use client";

import { useState } from "react";
import Nav from "@/components/Nav";

type PriceModel = "in_subscription" | "pay_once" | "free";

export default function UploadPage() {
  const [priceModel, setPriceModel] =
    useState<PriceModel>("in_subscription");

  return (
    <main>
      <Nav />

      <section className="px-5 sm:px-8 lg:px-10 pt-10 sm:pt-12 pb-24 max-w-[820px] mx-auto">
        <h1 className="font-display text-[24px] sm:text-[32px] md:text-[42px] leading-[1.0] tracking-tight">
          Upload your music
        </h1>

        <p className="mt-6 text-[14px] sm:text-[16px] text-neutral-600 max-w-2xl leading-relaxed">
          Your file goes straight to Shelby. You own it forever.
        </p>

        <form
          className="mt-16 sm:mt-20 space-y-12 sm:space-y-14"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Song title
            </label>
            <input
              type="text"
              placeholder="Midnight Avenue"
              className="w-full bg-transparent text-[18px] sm:text-[22px] font-display outline-none pb-3 placeholder:text-neutral-300 focus:caret-[#00e5ff]"
              style={{ boxShadow: "inset 0 -1px 0 #ededed" }}
            />
          </div>

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Artist name
            </label>
            <input
              type="text"
              placeholder="Daisy Holland"
              className="w-full bg-transparent text-[18px] sm:text-[22px] font-display outline-none pb-3 placeholder:text-neutral-300"
              style={{ boxShadow: "inset 0 -1px 0 #ededed" }}
            />
          </div>

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Genre
            </label>
            <select
              className="w-full bg-transparent text-[16px] sm:text-[18px] outline-none pb-3 appearance-none cursor-pointer"
              style={{ boxShadow: "inset 0 -1px 0 #ededed" }}
              defaultValue="Hip hop"
            >
              <option>Hip hop</option>
              <option>R&amp;B</option>
              <option>Pop</option>
              <option>Rock</option>
              <option>Electronic</option>
              <option>Jazz</option>
              <option>Classical</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-5">
              Price model
            </label>
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {(
                [
                  { id: "in_subscription", label: "In subscription" },
                  { id: "pay_once", label: "Pay once to own" },
                  { id: "free", label: "Free" },
                ] as { id: PriceModel; label: string }[]
              ).map((opt) => {
                const selected = priceModel === opt.id;
                return (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setPriceModel(opt.id)}
                    className="text-[15px] sm:text-[17px] pb-2 transition-colors"
                    style={{
                      color: selected ? "#00e5ff" : "#0a0a0a",
                      boxShadow: selected ? "inset 0 -2px 0 #00e5ff" : "none",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {priceModel === "pay_once" && (
            <div>
              <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
                Price to own (SUSD)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="2.50"
                className="w-full bg-transparent text-[18px] sm:text-[22px] font-display tabular-nums outline-none pb-3 placeholder:text-neutral-300"
                style={{ boxShadow: "inset 0 -1px 0 #ededed" }}
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Audio file
            </label>
            <label className="block py-12 sm:py-14 text-center cursor-pointer hover:bg-neutral-50 transition-colors">
              <span className="text-[14px] sm:text-[16px] text-neutral-500">
                Click to upload or drag your audio file here
              </span>
              <input type="file" accept="audio/*" className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Cover art
            </label>
            <label className="block py-12 sm:py-14 text-center cursor-pointer hover:bg-neutral-50 transition-colors">
              <span className="text-[14px] sm:text-[16px] text-neutral-500">
                Click to upload or drag your cover image here
              </span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-[11px] sm:text-[12px] tracking-[0.3em] uppercase text-neutral-500 mb-3">
              Description
            </label>
            <textarea
              rows={5}
              placeholder="Something for the late night drives, the slow weeks, the long trips home."
              className="w-full bg-transparent text-[15px] sm:text-[16px] outline-none pb-3 resize-none placeholder:text-neutral-300 leading-relaxed"
              style={{ boxShadow: "inset 0 -1px 0 #ededed" }}
            />
          </div>

          <div className="pt-8">
            <h2 className="font-display text-[20px] sm:text-[24px] tracking-tight">
              What happens when you upload
            </h2>
            <ol className="mt-6 sm:mt-8 space-y-4 sm:space-y-5 text-neutral-700 text-[14px] sm:text-[15px] leading-relaxed">
              <li>
                <span className="text-neutral-400 mr-3 tabular-nums">01</span>
                Your file is pushed to Shelby decentralized storage and pinned
                across the network.
              </li>
              <li>
                <span className="text-neutral-400 mr-3 tabular-nums">02</span>
                A unique Shelby URL is generated for your track, owned by your
                wallet.
              </li>
              <li>
                <span className="text-neutral-400 mr-3 tabular-nums">03</span>
                Access rules and pricing are written on chain, exactly the way
                you set them.
              </li>
              <li>
                <span className="text-neutral-400 mr-3 tabular-nums">04</span>
                95% of every payment lands in your wallet in ShelbyUSD,
                instantly.
              </li>
            </ol>
          </div>

          <button
            type="submit"
            className="w-full text-[15px] sm:text-[16px] font-medium py-5 mt-6"
            style={{ background: "#00e5ff", color: "#000" }}
          >
            Publish your track
          </button>
        </form>
      </section>
    </main>
  );
}
