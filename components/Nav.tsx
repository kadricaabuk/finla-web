"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { EARLY_ACCESS_FORM_URL } from "../content/site";
import { FATURA_KONTROL_PATH } from "./FaturaKontrol";

function FreeBadge() {
  return (
    <span className="ml-1.5 rounded-full bg-signal-soft px-1.5 py-0.5 align-middle text-[10px] font-semibold text-signal-dark">
      ücretsiz
    </span>
  );
}

const LINKS = [
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#nasil-calisir", label: "Nasıl çalışır" },
  { href: "#teknoloji", label: "Teknoloji" },
  { href: "#guvenlik", label: "Güvenlik" },
  { href: "#sss", label: "SSS" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href={FATURA_KONTROL_PATH}
        className="flex h-9 items-center justify-center gap-2 bg-ink px-4 text-[13px] font-medium text-white/85 transition-colors hover:text-white"
      >
        <span className="rounded-full bg-signal-bright/15 px-2 py-0.5 text-[11px] font-semibold text-signal-bright">Yeni</span>
        <span className="truncate">Faturanı ücretsiz kontrol et</span>
        <span aria-hidden>→</span>
      </a>
      <div className="wrap flex h-16 items-center justify-between md:h-[72px]">
        <Link
          href="/"
          className="text-[26px] font-extrabold tracking-[-0.04em]"
          onClick={() => setOpen(false)}
        >
          finla
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          {/* plain <a>: /fatura-kontrol is a separate Next zone, needs a full page load */}
          <a href={FATURA_KONTROL_PATH} className="transition-colors hover:text-ink">
            Fatura kontrol
            <FreeBadge />
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={EARLY_ACCESS_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] sm:inline-block"
          >
            Erken erişime katıl
          </a>
          <button
            type="button"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full rounded bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[2px] w-full rounded bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`overflow-hidden bg-white/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[420px] border-t border-line opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="wrap flex flex-col gap-1 py-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-lg font-semibold tracking-tight transition-colors hover:bg-surface"
            >
              {l.label}
            </a>
          ))}
          <a
            href={FATURA_KONTROL_PATH}
            onClick={() => setOpen(false)}
            className="rounded-xl px-3 py-3 text-lg font-semibold tracking-tight transition-colors hover:bg-surface"
          >
            Fatura kontrol
            <FreeBadge />
          </a>
          <a
            href={EARLY_ACCESS_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-ink px-5 py-3.5 text-center text-sm font-semibold text-white"
          >
            Erken erişime katıl
          </a>
        </nav>
      </div>
    </header>
  );
}
