"use client";

import { useEffect, useState } from "react";
import { usePromo } from "../lib/promo";

const lineup = [
  { channel: "Sport", show: "Mecz ligowy na żywo", tone: "from-emerald-500/40 via-emerald-900/30" },
  { channel: "Wiadomości", show: "Serwis informacyjny", tone: "from-sky-500/40 via-sky-900/30" },
  { channel: "Piłka nożna", show: "Studio przedmeczowe", tone: "from-brand-500/45 via-brand-900/30" },
  { channel: "Filmy", show: "Wieczór filmowy", tone: "from-amber-400/40 via-orange-900/30" },
  { channel: "Motorsport", show: "Kwalifikacje wyścigu", tone: "from-accent-500/45 via-accent-600/20" },
];

const xmasLineup = [
  { channel: "Filmy", show: "Świąteczny wieczór filmowy", tone: "linear-gradient(165deg,color-mix(in srgb,var(--x1) 60%,#000),#07080d 75%)" },
  { channel: "Kolędy", show: "Koncert kolęd na żywo", tone: "linear-gradient(165deg,color-mix(in srgb,var(--x3) 38%,#000),#07080d 75%)" },
  { channel: "Dla dzieci", show: "Bajki na święta", tone: "linear-gradient(165deg,color-mix(in srgb,var(--x2) 50%,#000),#07080d 75%)" },
  { channel: "Sport", show: "Mecze w święta", tone: "linear-gradient(165deg,color-mix(in srgb,var(--x2) 35%,var(--x1) 25%),#07080d 75%)" },
  { channel: "Sylwester", show: "Wielki Sylwester na żywo", tone: "linear-gradient(165deg,color-mix(in srgb,var(--x3) 30%,var(--x1) 35%),#07080d 75%)" },
];

const SLIDE_MS = 3200;

function Pine({ className, delay = 0 }: { className?: string; delay?: number }) {
  const dots = [[50, 18, 0], [38, 38, 1], [62, 40, 2], [28, 60, 3], [50, 58, 4], [72, 62, 0], [20, 82, 1], [44, 80, 2], [66, 84, 3], [84, 86, 4]];
  return (
    <div className={`absolute ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 120" className="h-full w-full">
        <polygon points="50,4 76,44 24,44" fill="#0c3b27" />
        <polygon points="50,24 84,74 16,74" fill="#0f4a31" />
        <polygon points="50,48 92,104 8,104" fill="#135a3b" />
        <rect x="45" y="104" width="10" height="14" fill="#4a2b18" />
        <polygon points="50,-2 53,6 61,6 55,11 57,19 50,14 43,19 45,11 39,6 47,6" fill="var(--x3)" />
      </svg>
      {dots.map(([x, y, c], i) => (
        <span
          key={i}
          className="xmas-bulb absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: `${x}%`, top: `${y}%`,
            background: `var(--xb${c})`, boxShadow: `0 0 8px 2px var(--xb${c})`,
            animationDelay: `${delay + i * 0.23}s`,
          }}
        />
      ))}
    </div>
  );
}

function ScreenSnow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          className="xmas-flake-s"
          style={{
            left: `${(i * 29) % 100}%`, width: 2 + (i % 3), height: 2 + (i % 3),
            animationDuration: `${5 + (i % 6)}s`, animationDelay: `-${(i * 7) % 9}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function HeroScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % lineup.length), SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  const xmas = usePromo();
  const items = xmas ? xmasLineup : lineup;
  const current = items[index];

  return (
    <div className="relative">
      {/* Glow behind the screen */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-600/30 via-accent-600/20 to-sky-500/10 blur-3xl" aria-hidden="true" />

      {xmas && (
        <>
          {/* Santa hat on the corner of the TV */}
          <svg viewBox="0 0 120 100" className="pointer-events-none absolute -left-5 -top-9 z-20 h-16 w-20 -rotate-12 sm:-left-7 sm:-top-12 sm:h-24 sm:w-28" aria-hidden="true">
            <path d="M14 78 C18 30 52 8 96 22 C80 30 74 46 80 78 Z" fill="#d11a2a" />
            <path d="M14 78 C18 30 52 8 96 22 C86 28 80 36 76 46 C60 30 34 36 22 62 Z" fill="#ef3340" opacity=".55" />
            <rect x="8" y="72" width="82" height="18" rx="9" fill="#fff" />
            <circle cx="98" cy="22" r="11" fill="#fff" />
          </svg>
          {/* Gift tag */}
          <div className="absolute -bottom-4 right-3 z-20 animate-float rounded-2xl border border-(--x3)/50 bg-ink/90 px-3 py-2 text-xs font-extrabold text-white shadow-xl backdrop-blur sm:right-8 sm:text-sm">
            <span className="xmas-gift">🎁</span> <span className="text-(--x3)">+3 mies. gratis</span>
          </div>
        </>
      )}

      {/* TV frame */}
      <div className="relative rounded-[1.75rem] border border-white/10 bg-card/80 p-2.5 shadow-2xl shadow-black/60 backdrop-blur">
        {xmas && (
          <>
            {/* snow resting on top of the frame */}
            <div
              className="pointer-events-none absolute inset-x-6 -top-2 z-10 h-3 opacity-95"
              style={{ background: "radial-gradient(circle at 12px 100%, #fff 11px, transparent 12px) 0 0/26px 100% repeat-x, radial-gradient(circle at 26px 100%, #e8f1ff 8px, transparent 9px) 0 0/34px 100% repeat-x" }}
              aria-hidden="true"
            />
            {/* light string along the top edge */}
            <div className="pointer-events-none absolute inset-x-8 -top-1 z-10 flex justify-between" aria-hidden="true">
              {Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  className="xmas-bulb block h-2 w-1.5 rounded-b-full"
                  style={{ background: `var(--xb${i % 5})`, boxShadow: `0 0 8px 2px var(--xb${i % 5})`, animationDelay: `${(i % 5) * 0.3}s`, marginTop: i % 2 ? 6 : 10 }}
                />
              ))}
            </div>
          </>
        )}
        <div className="relative aspect-video overflow-hidden rounded-[1.25rem] bg-ink">
          {/* Program picture: one layer per channel, cross-faded */}
          {items.map((item, i) => (
            <div
              key={item.channel}
              className={`absolute inset-0 ${xmas ? "" : `bg-gradient-to-br ${item.tone} to-ink`} transition-opacity duration-1000 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              style={xmas ? { background: item.tone } : undefined}
              aria-hidden="true"
            >
              {xmas ? (
                <>
                  <div className="absolute right-[12%] top-[16%] h-8 w-8 rounded-full bg-amber-50 shadow-[0_0_40px_10px_rgba(255,244,200,.35)] sm:h-10 sm:w-10" />
                  <ScreenSnow />
                  <Pine className="bottom-[12%] left-[8%] h-[46%] w-[20%]" delay={i * 0.4} />
                  <Pine className="bottom-[10%] right-[10%] h-[58%] w-[24%]" delay={i * 0.4 + 0.7} />
                  <Pine className="bottom-[14%] left-[26%] h-[30%] w-[13%] opacity-80" delay={i * 0.4 + 1.1} />
                  <div className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-white/90 via-white/60 to-transparent" style={{ clipPath: "ellipse(75% 100% at 50% 100%)" }} />
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-grid opacity-60" />
                  <div className="absolute -bottom-1/3 left-1/2 h-2/3 w-2/3 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
                </>
              )}
            </div>
          ))}

          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3 sm:p-4">
            <span className="flex items-center gap-1.5 rounded-md bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              Na żywo
            </span>
            <span className="rounded-md border border-white/15 bg-black/30 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
              4K UHD
            </span>
          </div>

          {/* Play glyph */}
          <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
            <div className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-white"><path d="M8 5v14l11-7z" /></svg>
            </div>
          </div>

          {/* Now playing */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 sm:p-4">
            <div className="flex items-end justify-between gap-3">
              <div key={current.channel} className="min-w-0 animate-fade-up">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">{current.channel}</p>
                <p className="truncate text-sm sm:text-base font-bold text-white">{current.show}</p>
              </div>
              <div className="flex h-5 items-end gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3].map((b) => (
                  <span
                    key={b}
                    className="w-1 origin-bottom rounded-full bg-brand-400 animate-equalizer"
                    style={{ height: "100%", animationDelay: `${b * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/15">
              <div key={index} className="h-full origin-left rounded-full bg-gradient-to-r from-brand-500 to-accent-500 animate-progress" />
            </div>
          </div>
        </div>

        {/* Channel strip under the screen */}
        <div className="mt-2.5 grid grid-cols-5 gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.channel}
              type="button"
              onClick={() => setIndex(i)}
              className={`truncate rounded-lg px-1.5 py-1.5 text-[10px] sm:text-[11px] font-semibold transition-all ${
                i === index
                  ? "bg-gradient-to-r from-brand-600 to-accent-600 text-white shadow-lg shadow-brand-600/30"
                  : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.channel}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
