import { CONTACT_EMAIL, FAQS } from "@/content/site";
import Reveal from "./Reveal";

export default function Faq() {
  return (
    <section className="border-t border-rule py-20 md:py-32" id="sss">
      <div className="wrap">
        <p className="folio">§ 09 · Sorular</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="serif text-[46px] sm:text-[64px]">
              Aklındaki soru muhtemelen <em>burada.</em>
            </h2>
            <p className="mt-6 text-stone">
              Cevabını bulamadın mı?{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-ink"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              adresine yaz, dönelim.
            </p>
          </Reveal>

          <div className="border-t border-ink">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <details className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-start gap-5 py-6 text-[18px] font-semibold tracking-tight">
                    <span className="w-6 shrink-0 pt-1 font-mono text-[11px] font-normal text-stone">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1">{f.q}</span>
                    <span
                      aria-hidden
                      className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-lg font-normal transition-transform duration-300 group-open:bg-ink group-open:text-cream"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 pl-11 pr-12 leading-relaxed text-stone">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
