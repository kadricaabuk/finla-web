"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hero signature: one Turkish sentence turns into an official invoice slip.
 * The sentence types itself, finla underlines what it understood (alıcı,
 * tutar, vergi…), runs its tools, prints the receipt line by line and
 * stamps it "GİB'e iletildi". Cycles through three scenarios; chips let the
 * visitor pick one (and stop the auto-tour).
 */

type Seg = { t: string; tag?: boolean };
type Line =
  | { kind: "row"; k: string; v: string; neg?: boolean }
  | { kind: "rule" }
  | { kind: "total"; k: string; v: string };

type Scenario = {
  chip: string;
  segs: Seg[];
  parsed: [string, string][];
  docType: string;
  no: string;
  buyer: string;
  tools: string[];
  lines: Line[];
};

const SCENARIOS: Scenario[] = [
  {
    chip: "Fatura kes",
    segs: [
      { t: "Yılmaz İnşaat", tag: true },
      { t: "'a " },
      { t: "10.000 TL", tag: true },
      { t: " " },
      { t: "+ KDV", tag: true },
      { t: " fatura kes" },
    ],
    parsed: [
      ["alıcı", "Yılmaz İnşaat A.Ş."],
      ["tutar", "10.000,00 ₺"],
      ["vergi", "KDV %20"],
      ["belge", "e-Arşiv"],
    ],
    docType: "e-Arşiv Fatura",
    no: "FNL2026000000148",
    buyer: "Yılmaz İnşaat A.Ş.",
    tools: ["musteri_bul", "vergi_kontrol", "fatura_olustur"],
    lines: [
      { kind: "row", k: "Hizmet bedeli", v: "10.000,00 ₺" },
      { kind: "row", k: "KDV %20", v: "2.000,00 ₺" },
      { kind: "rule" },
      { kind: "total", k: "Toplam", v: "12.000,00 ₺" },
    ],
  },
  {
    chip: "Dövizli",
    segs: [
      { t: "Acme Ltd", tag: true },
      { t: "'ye " },
      { t: "500 dolarlık", tag: true },
      { t: " " },
      { t: "danışmanlık", tag: true },
      { t: " faturası kes" },
    ],
    parsed: [
      ["alıcı", "Acme Ltd. Şti."],
      ["döviz", "500,00 USD"],
      ["kalem", "Danışmanlık"],
      ["belge", "e-Fatura"],
    ],
    docType: "e-Fatura",
    no: "FNL2026000000149",
    buyer: "Acme Ltd. Şti.",
    tools: ["musteri_bul", "kur_getir", "fatura_olustur"],
    lines: [
      { kind: "row", k: "Danışmanlık", v: "500,00 USD" },
      { kind: "row", k: "Kur USD/TRY", v: "42,5000" },
      { kind: "row", k: "Matrah", v: "21.250,00 ₺" },
      { kind: "row", k: "KDV %20", v: "4.250,00 ₺" },
      { kind: "rule" },
      { kind: "total", k: "Toplam", v: "25.500,00 ₺" },
    ],
  },
  {
    chip: "Tevkifatlı",
    segs: [
      { t: "Ege Otel", tag: true },
      { t: "'e " },
      { t: "8.000 TL", tag: true },
      { t: " " },
      { t: "temizlik hizmeti", tag: true },
      { t: " faturası kes, " },
      { t: "tevkifatlı", tag: true },
    ],
    parsed: [
      ["alıcı", "Ege Otel Turizm A.Ş."],
      ["tutar", "8.000,00 ₺"],
      ["tevkifat", "9/10"],
      ["belge", "e-Fatura"],
    ],
    docType: "e-Fatura",
    no: "FNL2026000000150",
    buyer: "Ege Otel Turizm A.Ş.",
    tools: ["musteri_bul", "tevkifat_kodu", "fatura_olustur"],
    lines: [
      { kind: "row", k: "Temizlik hizmeti", v: "8.000,00 ₺" },
      { kind: "row", k: "KDV %20", v: "1.600,00 ₺" },
      { kind: "row", k: "Tevkifat 9/10", v: "−1.440,00 ₺", neg: true },
      { kind: "rule" },
      { kind: "total", k: "Ödenecek", v: "8.160,00 ₺" },
    ],
  },
];

const MAX_LINES = Math.max(...SCENARIOS.map((s) => s.lines.length));

type Run = {
  typed: number;
  parsed: boolean;
  tools: number;
  printed: number; // 0 = nothing, 1 = buyer header, 2.. = lines
  stamped: boolean;
};

const EMPTY: Run = { typed: 0, parsed: false, tools: 0, printed: 0, stamped: false };

function sentenceOf(s: Scenario) {
  return s.segs.map((g) => g.t).join("");
}

function finalRun(s: Scenario): Run {
  return {
    typed: sentenceOf(s).length,
    parsed: true,
    tools: s.tools.length,
    printed: s.lines.length + 1,
    stamped: true,
  };
}

export default function SentenceInvoice() {
  const [idx, setIdx] = useState(0);
  const [run, setRun] = useState<Run>(EMPTY);
  const [manual, setManual] = useState(false);
  const [active, setActive] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const reduced = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const sc = SCENARIOS[idx];

  // start once the slip is on screen
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // timeline for the current scenario
  useEffect(() => {
    if (!active) return;
    if (reduced.current) {
      setRun(finalRun(sc));
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    const text = sentenceOf(sc);

    setRun(EMPTY);
    let t = 450;
    for (let i = 1; i <= text.length; i++) {
      at(t, () => setRun((r) => ({ ...r, typed: i })));
      t += text[i - 1] === " " ? 55 : 34;
    }
    t += 380;
    at(t, () => setRun((r) => ({ ...r, parsed: true })));
    t += 520;
    for (let i = 1; i <= sc.tools.length; i++) {
      at(t, () => setRun((r) => ({ ...r, tools: i })));
      t += 360;
    }
    for (let i = 1; i <= sc.lines.length + 1; i++) {
      at(t, () => setRun((r) => ({ ...r, printed: i })));
      t += 210;
    }
    t += 180;
    at(t, () => setRun((r) => ({ ...r, stamped: true })));

    if (!manual) {
      at(t + 3400, () => setIdx((i) => (i + 1) % SCENARIOS.length));
    }

    return () => timers.forEach(clearTimeout);
  }, [idx, active, manual, sc, runKey]);

  function pick(i: number) {
    setManual(true);
    setActive(true);
    setIdx(i);
    setRunKey((k) => k + 1); // also replays when the same chip is picked again
  }

  const text = sentenceOf(sc);
  const typing = run.typed < text.length;

  // render typed sentence segment by segment
  let remaining = run.typed;
  const segNodes = sc.segs.map((g, i) => {
    const shown = g.t.slice(0, Math.max(0, remaining));
    remaining -= g.t.length;
    if (!shown) return null;
    return g.tag ? (
      <span key={i} className={`token ${run.parsed ? "is-on" : ""}`}>
        {shown}
      </span>
    ) : (
      <span key={i}>{shown}</span>
    );
  });

  return (
    <div
      ref={rootRef}
      className="relative mx-auto w-full max-w-[468px]"
      aria-label="finla demosu: bir cümle yazılıyor ve resmî bir faturaya dönüşüyor"
      role="group"
    >
      {/* composer */}
      <div className="relative z-10 rounded-[22px] border border-ink/10 bg-white p-4 shadow-[0_1px_0_rgba(10,10,10,0.04),0_18px_40px_-22px_rgba(60,48,24,0.35)] sm:p-5">
        <div className="flex items-center justify-between font-mono text-[10.5px] text-stone">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
            finla&apos;ya yaz
          </span>
          <span>{String(idx + 1).padStart(2, "0")} / 03</span>
        </div>

        <p className="mt-3 min-h-[3.1em] text-[18px] font-medium leading-[1.45] tracking-[-0.01em] sm:text-[19px]">
          {segNodes}
          <span
            className={`ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-ink ${
              typing ? "" : "animate-blink"
            }`}
          />
        </p>

        <div className="mt-3 flex min-h-[54px] flex-wrap content-start gap-1.5 border-t border-dashed border-rule pt-3 sm:min-h-[28px]">
          {run.parsed &&
            sc.parsed.map(([k, v], i) => (
              <span
                key={k}
                className="animate-pop rounded-md bg-cream px-2 py-1 font-mono text-[10.5px] text-ink/80"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="text-stone">{k}</span> {v}
              </span>
            ))}
        </div>
      </div>

      {/* tool trace */}
      <div className="flex min-h-[44px] flex-wrap items-center gap-x-3 gap-y-1 px-5 py-3 font-mono text-[10.5px] text-stone">
        {sc.tools.slice(0, run.tools).map((tool, i) => (
          <span key={tool} className="flex animate-rise items-center gap-1">
            <span className="text-ink/30">{i === 0 ? "→" : "·"}</span>
            {tool}
            <span className="text-signal-dark">✓</span>
          </span>
        ))}
      </div>

      {/* receipt */}
      <div className="receipt-shadow relative mx-2 rotate-[0.7deg] sm:mx-7">
        <div className="bg-white px-5 pb-[76px] pt-5 font-mono text-[11.5px] leading-relaxed text-ink sm:px-6 sm:text-[12px]">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[19px] font-extrabold tracking-[-0.04em]">finla</span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-stone">{sc.docType}</span>
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-stone">
            <span>No {sc.no}</span>
            <span>GİB uyumlu</span>
          </div>

          <div className="my-3 border-t border-dashed border-ink/20" />

          <div className="min-h-[1.6em]">
            {run.printed >= 1 && (
              <div className="animate-print">
                <span className="text-stone">SAYIN </span>
                <span className="font-semibold">{sc.buyer}</span>
              </div>
            )}
          </div>

          <div className="my-3 border-t border-dashed border-ink/20" />

          <div style={{ minHeight: `${MAX_LINES * 1.75}em` }}>
            {sc.lines.map((ln, i) => {
              const on = run.printed >= i + 2;
              const cls = on ? "animate-print" : "invisible";
              if (ln.kind === "rule")
                return <div key={i} className={`${cls} my-2 border-t border-ink/70`} />;
              if (ln.kind === "total")
                return (
                  <div key={i} className={`${cls} flex items-baseline text-[13px] font-semibold`}>
                    <span className="uppercase tracking-[0.06em]">{ln.k}</span>
                    <span className="leader" />
                    <span className="tabular-nums">{ln.v}</span>
                  </div>
                );
              return (
                <div key={i} className={`${cls} flex items-baseline py-[1px]`}>
                  <span className="text-ink/75">{ln.k}</span>
                  <span className="leader" />
                  <span className={`tabular-nums ${ln.neg ? "text-stone" : ""}`}>{ln.v}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="zigzag-b" />

        {run.stamped && (
          <div
            aria-hidden
            className="absolute bottom-6 right-5 animate-stamp rounded-md border-[2px] border-signal-dark/80 px-3 py-1.5 text-center font-mono text-signal-dark/90 mix-blend-multiply sm:right-6"
          >
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em]">
              GİB&apos;e iletildi
            </span>
            <span className="block text-[9px] tracking-[0.08em] opacity-80">onaylı entegratör</span>
          </div>
        )}
      </div>

      {/* scenario picker */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <span className="mr-1 font-mono text-[10.5px] text-stone">dene:</span>
        {SCENARIOS.map((s, i) => (
          <button
            key={s.chip}
            type="button"
            onClick={() => pick(i)}
            className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
              i === idx
                ? "border-ink bg-ink text-cream"
                : "border-ink/15 bg-white/60 text-ink/75 hover:border-ink/40 hover:text-ink"
            }`}
          >
            {s.chip}
          </button>
        ))}
      </div>
      <span className="sr-only">
        Örnek: “{text}” cümlesi yazıldığında finla alıcıyı, tutarı ve vergiyi çıkarır, faturayı
        hazırlar ve GİB onaylı entegratör üzerinden iletir.
      </span>
    </div>
  );
}
