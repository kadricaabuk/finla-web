import Reveal from "./Reveal";

function ChatVisual() {
  return (
    <div className="space-y-2 text-[12.5px]">
      <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2 text-cream">
        Acme Ltd&apos;ye 25.000 TL + KDV fatura kes
      </div>
      <div className="flex w-fit items-center gap-2.5 rounded-2xl rounded-bl-md border border-ink/10 bg-white px-3.5 py-2">
        <span className="font-semibold">e-Fatura · 30.000,00 ₺</span>
        <span className="rounded-full bg-signal-soft px-2 py-0.5 text-[10.5px] font-semibold text-signal-dark">
          GİB&apos;e iletildi
        </span>
      </div>
    </div>
  );
}

function InboxVisual() {
  const rows = [
    ["Deniz Enerji A.Ş.", "3.240,00 ₺", "Kabul", "bg-signal-soft text-signal-dark"],
    ["Kuzey Lojistik", "689,90 ₺", "Bekliyor", "bg-amber-soft text-amber"],
    ["Ofis Kırtasiye", "1.150,00 ₺", "Red", "bg-red-soft text-red"],
  ];
  return (
    <ul className="divide-y divide-ink/[0.07] rounded-xl border border-ink/10 bg-white text-[12px]">
      {rows.map(([n, a, s, c]) => (
        <li key={n} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
          <span className="truncate font-medium">{n}</span>
          <span className="flex shrink-0 items-center gap-2 tabular-nums">
            {a}
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${c}`}>{s}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function TaxVisual() {
  return (
    <div className="flex flex-wrap gap-2 font-mono text-[11.5px]">
      {["KDV %20", "KDV %10", "Tevkifat 9/10", "Tevkifat 5/10", "İstisna 301"].map((c) => (
        <span key={c} className="rounded-lg border border-ink/10 bg-white px-2.5 py-1.5 text-ink/75">
          {c}
        </span>
      ))}
      <span className="rounded-lg bg-ink px-2.5 py-1.5 text-cream">otomatik</span>
    </div>
  );
}

function FxVisual() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[14px] font-semibold tabular-nums">
      <span className="rounded-xl border border-ink/10 bg-white px-3.5 py-2">$500</span>
      <span aria-hidden className="text-stone">→</span>
      <span className="rounded-xl border border-ink/10 bg-white px-3.5 py-2">21.250,00 ₺</span>
      <span className="font-mono text-[10.5px] font-normal text-stone">günün kuru</span>
    </div>
  );
}

function ExcelVisual() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white px-3.5 py-3">
      <span className="flex items-center gap-2.5 font-mono text-[11.5px]">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-signal-soft text-[11px] font-bold text-signal-dark">
          X
        </span>
        haziran-faturalar.xlsx
      </span>
      <span className="text-[12px] font-semibold">Paylaş →</span>
    </div>
  );
}

function StreamVisual() {
  return (
    <div className="space-y-2 rounded-xl border border-ink/10 bg-white p-4" aria-hidden>
      <span className="block h-2 w-4/5 animate-pulse-soft rounded bg-ink/15" />
      <span className="block h-2 w-full animate-pulse-soft rounded bg-ink/10 [animation-delay:200ms]" />
      <span className="flex items-center gap-1.5">
        <span className="block h-2 w-2/3 animate-pulse-soft rounded bg-ink/15 [animation-delay:400ms]" />
        <span className="h-3.5 w-[2px] animate-blink bg-ink" />
      </span>
    </div>
  );
}

const ITEMS = [
  {
    title: "Sohbetle fatura kes",
    desc: "Alıcı, tutar, vergi: hepsini tek cümleden çıkarır. Belge tipini alıcının mükellefiyetine göre kendisi seçer, onayınla GİB'e iletir.",
    Visual: ChatVisual,
  },
  {
    title: "Gelen faturalar tek listede",
    desc: "Entegratörden düşen her fatura anında listelenir; kabul ya da ret yanıtını sohbetten veya listeden tek dokunuşla ver.",
    Visual: InboxVisual,
  },
  {
    title: "Vergi zekâsı içeride",
    desc: "KDV oranları, tevkifat ve istisna kodları GİB kod listeleriyle birebir. Sen oranı bilmesen de finla bilir.",
    Visual: TaxVisual,
  },
  {
    title: "Dövizli fatura, güncel kurla",
    desc: "“500 dolarlık fatura kes” de; finla günün kurunu çeker, TL karşılığını hesaplar ve faturaya işler.",
    Visual: FxVisual,
  },
  {
    title: "Raporunu iste, Excel'ini al",
    desc: "“Geçen ayı Excel'e dök”: muhasebecinle paylaşıma hazır .xlsx dosyası, saniyeler içinde elinde.",
    Visual: ExcelVisual,
  },
  {
    title: "Cevaplar canlı akar",
    desc: "Yanıtlar kelime kelime, gerçek zamanlı gelir. Bekleme çarkı yok; finla düşünürken ne yaptığını görürsün.",
    Visual: StreamVisual,
  },
];

export default function Features() {
  return (
    <section className="grain py-20 md:py-32" id="ozellikler">
      <div className="wrap">
        <p className="folio">§ 03 · Yetenekler</p>

        <div className="mt-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="serif max-w-3xl text-[46px] sm:text-[64px] lg:text-[72px]">
              Muhasebe programı değil. <em>Muhasebe asistanı.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-stone lg:pb-3 lg:text-right">
              13 uzman araç, tek sohbet penceresi. Fihrist aşağıda.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-ink">
          {ITEMS.map(({ title, desc, Visual }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={i * 60}
              className="group grid gap-6 border-b border-rule py-8 transition-colors duration-300 hover:bg-white/50 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,22rem)] md:items-center md:gap-8 md:py-10 lg:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,22rem)]"
            >
              <span className="font-mono text-[12px] text-stone md:pl-2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:contents">
                <h3 className="serif text-[34px] leading-[1.02] sm:text-[40px] lg:text-[36px] xl:text-[40px]">{title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-stone lg:mt-0">{desc}</p>
              </div>
              <div className="transition-transform duration-500 group-hover:-translate-y-1 md:pr-2">
                <Visual />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
