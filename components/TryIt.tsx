import ChatDemo from "./ChatDemo";
import Reveal from "./Reveal";

const NOTES = [
  ["Sohbet", "Senaryo çiplerine dokun: fatura kes, bu ayı göster, kabul et, Excel'e dök."],
  ["Menü", "Sol üstten Giden, Gelen ve Profil ekranlarına geç; faturaya dokunup detayını aç."],
  ["Araçlar", "finla'nın hangi aracı çalıştırdığını cevap gelmeden önce satır satır görürsün."],
];

export default function TryIt() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream md:py-32" id="uygulama">
      <div
        aria-hidden
        className="absolute -left-40 top-1/3 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(242,238,229,0.08),transparent)]"
      />
      <div className="wrap relative">
        <p className="folio-dark">§ 04 · Uygulama</p>

        <div className="mt-12 grid items-center gap-16 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-24">
          <Reveal className="order-2 lg:order-1">
            <ChatDemo />
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <h2 className="serif text-[46px] sm:text-[64px] lg:text-[76px]">
                Okumak yetmez. <em className="text-cream/55">Dokun, dene.</em>
              </h2>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-cream/60">
                Yandaki telefon, uygulamanın birebir kopyası. Bir senaryo seç, finla&apos;nın
                bir cümleyi nasıl faturaya çevirdiğini baştan sona izle.
              </p>
            </Reveal>

            <dl className="mt-12 border-t border-cream/15">
              {NOTES.map(([k, v], i) => (
                <Reveal
                  key={k}
                  delay={i * 90}
                  className="grid gap-2 border-b border-cream/15 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/45 sm:pt-1">
                    {k}
                  </dt>
                  <dd className="text-[15.5px] leading-relaxed text-cream/80">{v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
