"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type Source = "cümleden" | "rehberden" | "otomatik";

const FIELDS: { label: string; value: string; src: Source }[] = [
  { label: "Belge tipi", value: "e-Arşiv", src: "otomatik" },
  { label: "Fatura tarihi", value: "Bugün", src: "otomatik" },
  { label: "Alıcı unvanı", value: "Yılmaz İnşaat A.Ş.", src: "cümleden" },
  { label: "VKN / TCKN", value: "4810 •••• 21", src: "rehberden" },
  { label: "Vergi dairesi", value: "Kozyatağı", src: "rehberden" },
  { label: "Adres", value: "Kayıtlı adres", src: "rehberden" },
  { label: "Mal / hizmet", value: "Hizmet bedeli", src: "cümleden" },
  { label: "Miktar · birim", value: "1 Adet", src: "otomatik" },
  { label: "Birim fiyat", value: "10.000,00 ₺", src: "cümleden" },
  { label: "KDV oranı", value: "%20", src: "cümleden" },
  { label: "Tevkifat / istisna", value: "Yok", src: "otomatik" },
  { label: "Para birimi", value: "TRY", src: "otomatik" },
];

const SRC_CLASS: Record<Source, string> = {
  cümleden: "bg-ink text-cream",
  rehberden: "bg-cream-deep text-ink/80",
  otomatik: "bg-signal-soft text-signal-dark",
};

export default function FormFill() {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilled(FIELDS.length);
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let i = 0;
        timer = setInterval(() => {
          i += 1;
          setFilled(i);
          if (i >= FIELDS.length) clearInterval(timer);
        }, 190);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  const done = filled >= FIELDS.length;

  return (
    <section className="grain border-t border-rule py-20 md:py-32" id="fark">
      <div className="wrap">
        <p className="folio">§ 01 · Fark</p>

        <div className="mt-12 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <h2 className="serif text-[46px] sm:text-[64px] lg:text-[72px]">
              Fatura ekranındaki her alan, <em>cümlende</em> zaten var.
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-stone">
              finla cümleni okur, eksiği müşteri rehberinden tamamlar, belge tipini ve vergi
              kodunu kendisi seçer. Sana kalan tek şey, göndermeden önce bakıp onaylamak.
            </p>

            <div className="mt-10 max-w-md rounded-2xl border border-ink/10 bg-white px-5 py-4 shadow-[0_18px_40px_-26px_rgba(60,48,24,0.4)]">
              <p className="font-mono text-[10.5px] text-stone">senin yazdığın</p>
              <p className="mt-1.5 text-[17px] font-medium tracking-[-0.01em]">
                Yılmaz İnşaat&apos;a 10.000 TL + KDV fatura kes
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2 font-mono text-[10.5px]">
              {(Object.keys(SRC_CLASS) as Source[]).map((s) => (
                <li key={s} className={`rounded-md px-2 py-1 ${SRC_CLASS[s]}`}>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div
              ref={ref}
              className="overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_30px_60px_-34px_rgba(60,48,24,0.45)]"
            >
              <div className="flex items-center justify-between border-b border-ink/10 bg-[#FBFAF7] px-5 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </span>
                <span className="font-mono text-[10.5px] text-stone">yeni_fatura · klasik ekran</span>
              </div>

              <dl className="grid sm:grid-cols-2">
                {FIELDS.map((f, i) => {
                  const on = i < filled;
                  return (
                    <div
                      key={f.label}
                      className="flex flex-col gap-1.5 border-b border-ink/[0.07] px-5 py-3.5 sm:[&:nth-child(odd)]:border-r"
                    >
                      <dt className="flex items-center justify-between text-[11.5px] font-medium text-stone">
                        {f.label}
                        {on && (
                          <span
                            className={`animate-pop rounded px-1.5 py-px font-mono text-[9.5px] ${SRC_CLASS[f.src]}`}
                          >
                            {f.src}
                          </span>
                        )}
                      </dt>
                      <dd
                        className={`flex h-9 items-center rounded-lg border px-3 text-[14px] transition-colors duration-300 ${
                          on ? "border-ink/15 bg-white font-medium" : "border-dashed border-ink/15 bg-cream/40"
                        }`}
                      >
                        {on ? <span className="animate-rise">{f.value}</span> : null}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FBFAF7] px-5 py-4">
                <span className="font-mono text-[11px] tabular-nums text-stone">
                  {String(filled).padStart(2, "0")} / {FIELDS.length} alan dolduruldu
                </span>
                <span
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-500 ${
                    done ? "bg-ink text-cream" : "bg-ink/10 text-ink/40"
                  }`}
                >
                  Onayla ve gönder
                </span>
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[11px] text-stone">
              senin payın: 1 cümle + 1 onay
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
