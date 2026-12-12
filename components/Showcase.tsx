import SuggestDemo from "./SuggestDemo";
import InboxFlowDemo from "./InboxFlowDemo";
import LoginDemo from "./LoginDemo";
import Reveal from "./Reveal";

const SCREENS = [
  { Demo: SuggestDemo, caption: "Boş sayfa korkusu yok: öneriler hazır." },
  { Demo: InboxFlowDemo, caption: "Giden'den gelen'e: menüden tek dokunuş." },
  { Demo: LoginDemo, caption: "Telefon + PIN: sonraki girişlerin bu kadar." },
];

export default function Showcase() {
  return (
    <section className="grain overflow-hidden py-20 md:py-32">
      <div className="wrap">
        <p className="folio">§ 06 · Ekranlar</p>

        <Reveal>
          <h2 className="serif mt-12 max-w-3xl text-[46px] sm:text-[64px] lg:text-[72px]">
            Sade görünür. Çünkü işi <em>arkada</em> finla yapar.
          </h2>
        </Reveal>

        <div className="mt-16 grid items-end gap-14 sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {SCREENS.map(({ Demo, caption }, i) => (
            <Reveal key={caption} delay={i * 130} className={i === 1 ? "sm:-translate-y-10" : ""}>
              <figure>
                <Demo />
                <figcaption className="mx-auto mt-7 max-w-[280px] border-t border-rule pt-3 text-[14px] text-stone">
                  <span className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink">
                    Şekil {i + 1}
                  </span>
                  {caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
