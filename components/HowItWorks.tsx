import Reveal from "./Reveal";

const STEPS = [
  {
    n: "1",
    who: "sen",
    title: "Derdini yaz",
    desc: "“Yılmaz İnşaat'a 10.000 TL + KDV fatura kes”: günlük konuştuğun Türkçeyle, tek cümle.",
  },
  {
    n: "2",
    who: "finla",
    title: "Anlar ve hazırlar",
    desc: "Alıcıyı, tutarı ve vergileri çıkarır; KDV, tevkifat ve istisna kodlarını otomatik uygular, onayına sunar.",
  },
  {
    n: "3",
    who: "finla",
    title: "GİB'e iletir",
    desc: "Onayladığın fatura, GİB onaylı entegratör üzerinden saniyeler içinde resmîleşir. Durumu sohbetten takip edersin.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-cream-deep/60 py-20 md:py-32" id="nasil-calisir">
      <div className="wrap">
        <p className="folio">§ 02 · Nasıl çalışır</p>

        <Reveal>
          <h2 className="serif mt-12 max-w-3xl text-[46px] sm:text-[64px] lg:text-[72px]">
            Üç adım. <em>İkisini</em> finla yapıyor.
          </h2>
        </Reveal>

        <ol className="mt-16 grid border-t border-ink md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.n}
              delay={i * 120}
              className="border-b border-rule py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-[96px] italic leading-[0.8] tracking-[-0.04em] md:text-[120px]">
                  {s.n}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] ${
                    s.who === "sen" ? "border border-ink/20 text-ink" : "bg-ink text-cream"
                  }`}
                >
                  {s.who}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2.5 max-w-sm leading-relaxed text-stone">{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200}>
          <p className="mt-12 flex flex-wrap items-center gap-3 text-[15px] text-stone">
            <span className="rounded-full bg-signal-soft px-3 py-1 font-mono text-[12px] font-semibold text-signal-dark">
              ~30 sn
            </span>
            Bir cümleden resmî faturaya ortalama süre (telefonunu cebinden çıkarıp koyman dahil).
          </p>
        </Reveal>
      </div>
    </section>
  );
}
