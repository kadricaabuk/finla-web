import Reveal from "./Reveal";

const PERSONAS = [
  {
    title: "Serbest çalışanlar",
    desc: "Ay sonunda tek kalemlik fatura için muhasebe programı açmak istemeyen freelancer'lar. Yaz, kes, işine dön.",
    example: "Müşterime 15.000 TL yazılım danışmanlığı faturası kes",
  },
  {
    title: "KOBİ sahipleri",
    desc: "Muhasebecisiyle arasında hızlı, self-servis bir katman isteyen işletmeler. Raporu finla'dan al, Excel'i muhasebeciye gönder.",
    example: "Bu çeyrekte kime ne kadar fatura kesmişim?",
  },
  {
    title: "E-ticaret esnafı",
    desc: "Gün içinde tekrarlayan, yüksek hacimli fatura kesen satıcılar. Sipariş bilgisini yapıştır, gerisi otomatik.",
    example: "Dünkü 8 siparişin faturalarını kes",
  },
];

export default function Audience() {
  return (
    <section className="grain py-20 md:py-32" id="kimler-icin">
      <div className="wrap">
        <p className="folio">§ 08 · Kimler için</p>

        <Reveal>
          <h2 className="serif mt-12 max-w-4xl text-[46px] sm:text-[64px] lg:text-[72px]">
            Muhasebeci değil. <em>Muhasebecine giden işi azaltan katman.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[22px] border border-ink/10 bg-ink/10 md:grid-cols-3">
          {PERSONAS.map((p, i) => (
            <Reveal key={p.title} delay={i * 110} className="flex flex-col bg-white p-7 md:p-8">
              <p className="font-serif text-[28px] italic leading-[1.1] tracking-[-0.015em]">
                “{p.example}”
              </p>
              <div className="mt-auto pt-12">
                <h3 className="border-t border-rule pt-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-stone">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
