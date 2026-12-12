import Reveal from "./Reveal";

const NODES = [
  { label: "Sen", sub: "Tek cümle Türkçe" },
  { label: "finla ajanı", sub: "Claude · 13 uzman araç", hero: true },
  { label: "Entegratör", sub: "GİB onaylı e-belge altyapısı" },
  { label: "GİB", sub: "Resmî e-Fatura / e-Arşiv" },
];

const STATS = [
  { value: "13", label: "uzman araç: fatura kesme, sorgu, gelen kutusu, Excel, kur…" },
  { value: "%100", label: "GİB veri sözleşmesi: belge, uçtan uca GİB şemasıyla taşınır" },
  { value: "<1 sn", label: "ilk yanıt: cevaplar gerçek zamanlı akışla gelir" },
  { value: "7/24", label: "hep açık: fatura kesmek mesai saati tanımaz" },
];

export default function Tech() {
  return (
    <section className="bg-ink pb-20 text-cream md:pb-32" id="teknoloji">
      <div className="wrap">
        <p className="folio-dark">§ 05 · Altyapı</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <h2 className="serif text-[46px] sm:text-[64px] lg:text-[72px]">
              Bir sohbet balonu değil. <em className="text-cream/55">Uçtan uca bir fatura ajanı.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-lg text-lg leading-relaxed text-cream/60 lg:pb-2">
              Her mesaj, araç kullanan bir yapay zekâ ajanına gider: niyetini çözer, doğru aracı
              seçer, vergileri hesaplar ve GİB onaylı entegratör üzerinden belgeyi resmîleştirir.
              Sen sadece sonucu görürsün.
            </p>
          </Reveal>
        </div>

        {/* route: four stations on one line */}
        <Reveal delay={150}>
          <ol className="relative mt-16 grid gap-8 md:grid-cols-4 md:gap-0">
            <span
              aria-hidden
              className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px border-l border-dashed border-cream/25 md:left-0 md:top-[7px] md:h-px md:w-full md:border-l-0 md:border-t"
            />
            {NODES.map((n, i) => (
              <li key={n.label} className="relative pl-8 md:pl-0 md:pr-6">
                <span
                  aria-hidden
                  className={`absolute left-0 top-0 block h-[15px] w-[15px] rounded-full border-2 ${
                    n.hero ? "border-cream bg-cream" : "border-cream/50 bg-ink"
                  }`}
                />
                <span className="block font-mono text-[10.5px] text-cream/40 md:mt-8">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`mt-1 block font-serif text-[34px] leading-none ${n.hero ? "italic" : ""}`}>
                  {n.label}
                </span>
                <span className="mt-2 block text-[13.5px] text-cream/50">{n.sub}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-20 grid border-t border-cream/15 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.value}
              delay={i * 100}
              className="border-b border-cream/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="block font-serif text-[64px] leading-none tracking-[-0.03em] tabular-nums">
                {s.value}
              </span>
              <span className="mt-4 block text-[13.5px] leading-relaxed text-cream/50">{s.label}</span>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 font-mono text-[11px] text-cream/40">
            Altyapı: gerçek zamanlı akış mimarisi, sunucusuz fonksiyonlar ve uçtan uca korunan GİB
            veri şeması.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
