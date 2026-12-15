"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { PROMO, usePromo } from "../lib/promo";

const NO_POPUP = ["/product", "/privacy-policy", "/terms-of-service", "/refund-policy", "/dmca"];
const POPUP_KEY = "xmas-popup-closed";
const BANNER_KEY = "xmas-banner-closed";

function useCountdown() {
  const [left, setLeft] = useState("");
  useEffect(() => {
    const tick = () => {
      const ms = Math.max(0, new Date(PROMO.endsAt).getTime() - Date.now());
      const d = Math.floor(ms / 864e5);
      const h = Math.floor((ms % 864e5) / 36e5);
      const m = Math.floor((ms % 36e5) / 6e4);
      setLeft(`${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return left;
}

const BULB_COLORS = ["var(--xb0)", "var(--xb1)", "var(--xb2)", "var(--xb3)", "var(--xb4)"];

function Lights() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-full flex h-5 justify-between px-1" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-px bg-black/40" />
      {Array.from({ length: 34 }, (_, i) => {
        const c = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <span
            key={i}
            className="xmas-bulb relative max-sm:[&:nth-child(even)]:hidden"
            style={{ animationDelay: `${(i % 5) * 0.36}s`, marginTop: i % 2 ? 3 : 0 }}
          >
            <span className="block h-1 w-1.5 bg-black/60" />
            <span
              className="block h-2.5 w-2 rounded-b-full rounded-t-sm"
              style={{ background: c, boxShadow: `0 0 8px 2px color-mix(in srgb, ${c} 80%, transparent)` }}
            />
          </span>
        );
      })}
    </div>
  );
}

function Snow() {
  const flakes = Array.from({ length: 44 }, (_, i) => ({
    left: (i * 37) % 100,
    size: i % 6 === 0 ? 8 : 3 + ((i * 7) % 5),
    dur: 9 + ((i * 5) % 11),
    delay: -((i * 3) % 14),
    drift: ((i * 13) % 40) - 20,
  }));
  return (
    <div className="pointer-events-none fixed inset-0 z-[45] overflow-hidden motion-reduce:hidden" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={{
            opacity: i % 6 === 0 ? 0.35 : 0.9,
            filter: i % 6 === 0 ? "blur(1.5px)" : undefined,
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function ChristmasPromo() {
  const active = usePromo();
  const pathname = usePathname();
  const left = useCountdown();
  const [banner, setBanner] = useState(true);
  const [theme, setTheme] = useState("a");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("xmas");
    const t = q ?? localStorage.getItem("xmas-theme") ?? "a";
    if (["a", "b", "c"].includes(t)) setTheme(t);
  }, []);
  useEffect(() => {
    if (!active) {
      delete document.documentElement.dataset.xmas;
      return;
    }
    document.documentElement.dataset.xmas = theme;
    localStorage.setItem("xmas-theme", theme);
  }, [theme, active]);
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    if (!active) return;
    if (sessionStorage.getItem(BANNER_KEY)) setBanner(false);
  }, [active]);

  // Swap the browser-tab icon for the promo period by retargeting the existing
  // icon links in place (head metadata in the server HTML stays untouched).
  useEffect(() => {
    if (!active) return;
    const links = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]'));
    const prev = links.map((l) => ({ l, href: l.getAttribute("href"), type: l.getAttribute("type"), sizes: l.getAttribute("sizes") }));
    links.forEach((l) => {
      l.setAttribute("href", "/favicon-xmas.svg?v=1");
      l.setAttribute("type", "image/svg+xml");
      l.removeAttribute("sizes");
    });
    return () => {
      prev.forEach(({ l, href, type, sizes }) => {
        if (href) l.setAttribute("href", href);
        if (type) l.setAttribute("type", type);
        if (sizes) l.setAttribute("sizes", sizes);
      });
    };
  }, [active]);

  // Push the fixed navbar / page down by the banner height.
  useEffect(() => {
    document.documentElement.style.setProperty("--promo-h", active && banner ? "40px" : "0px");
    return () => document.documentElement.style.setProperty("--promo-h", "0px");
  }, [active, banner]);

  useEffect(() => {
    if (!active || NO_POPUP.some((p) => pathname.startsWith(p))) return;
    const closedAt = Number(localStorage.getItem(POPUP_KEY) || 0);
    if (Date.now() - closedAt < 864e5) return;
    const t = setTimeout(() => setPopup(true), 9000);
    return () => clearTimeout(t);
  }, [active, pathname]);

  useEffect(() => {
    if (!popup) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePopup();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [popup]);

  function closePopup() {
    localStorage.setItem(POPUP_KEY, String(Date.now()));
    setPopup(false);
  }

  if (!active) return null;

  return (
    <>
      <Snow />

      {/* TEMPORARY colour preview switcher — remove before going live */}
      <div className="fixed bottom-4 left-4 z-[80] flex items-center gap-1 rounded-full border border-white/20 bg-black/80 p-1 text-xs font-bold text-white backdrop-blur">
        <span className="px-2 text-[10px] uppercase text-slate-400">Kolory</span>
        {[["a", "A Classic"], ["b", "B Red+Gold"], ["c", "C Ice"]].map(([k, label]) => (
          <button key={k} onClick={() => setTheme(k)} className={`rounded-full px-3 py-1.5 ${theme === k ? "bg-white text-black" : "hover:bg-white/15"}`}>
            {label}
          </button>
        ))}
      </div>

      {banner && (
        <div className="fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center gap-2 xmas-banner px-10 text-center text-[11px] font-semibold text-white shadow-lg sm:text-sm">
          <span className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" style={{ animation: "xmas-sweep 5s ease-in-out infinite" }} />
          </span>
          <Lights />
          <span aria-hidden="true" className="xmas-gift">🎄</span>
          <span className="truncate">
            Świąteczna oferta: <b className="text-(--x3)">12 mies. + 3 gratis</b>
            <span className="hidden sm:inline"> · 6 mies. + 1 gratis</span>
          </span>
          <span className="hidden rounded-full bg-black/25 px-2 py-0.5 text-xs tabular-nums text-(--x3) md:inline">
            ⏳ {left}
          </span>
          <a href="/#pricing" className="shrink-0 rounded-full bg-(--x3) px-3 py-1 text-[11px] font-bold text-black/80 hover:brightness-110 sm:text-xs">
            Zobacz
          </a>
          <button
            onClick={() => {
              sessionStorage.setItem(BANNER_KEY, "1");
              setBanner(false);
            }}
            className="absolute right-2 rounded-full p-1.5 text-white/80 hover:bg-black/20 hover:text-white"
            aria-label="Zamknij baner"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {popup && (
        <div
          className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={closePopup}
          role="dialog"
          aria-modal="true"
          aria-label="Świąteczna oferta"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-fade-up relative w-full max-w-md overflow-hidden rounded-3xl border xmas-popup p-7 text-center shadow-2xl shadow-black/60"
          >
            <button
              onClick={closePopup}
              className="absolute right-3 top-3 rounded-full p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Zamknij"
            >
              <X size={18} />
            </button>
            {["left-6 top-8", "right-10 top-14", "left-10 bottom-24", "right-6 bottom-40"].map((pos, i) => (
              <span
                key={pos}
                aria-hidden="true"
                className={`pointer-events-none absolute text-(--x3) ${pos}`}
                style={{ animation: `xmas-spark ${2.2 + i * 0.4}s ease-in-out ${i * 0.5}s infinite` }}
              >
                ✦
              </span>
            ))}
            <div className="text-6xl" aria-hidden="true" style={{ animation: "xmas-bounce 2.2s ease-in-out infinite" }}>🎅</div>
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-(--x3)">Świąteczna oferta</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white">
              12 miesięcy <span className="text-(--x3)">+ 3 gratis</span>
            </h2>
            <p className="mt-1 text-slate-300">15 miesięcy za <b className="text-white">€62</b> — tylko €4,13 / mies.</p>

            <div className="mt-4 xmas-box rounded-2xl px-4 py-2 text-sm">
              lub <b>6 mies. + 1 gratis</b> za €42
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Oferta do {PROMO.endsLabel} · Zostało: <span className="tabular-nums text-(--x3)">{left}</span>
            </p>

            <a
              href="/#pricing"
              onClick={closePopup}
              className="xmas-cta mt-5 block rounded-full py-3.5 text-base font-bold text-white shadow-lg shadow-red-900/50 transition hover:brightness-110"
            >
              Odbierz ofertę →
            </a>
            <button onClick={closePopup} className="mt-3 text-xs text-slate-400 underline-offset-2 hover:text-white hover:underline">
              Nie, dziękuję
            </button>
          </div>
        </div>
      )}
    </>
  );
}
