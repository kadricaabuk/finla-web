import SentenceInvoice from "./SentenceInvoice";
import Reveal from "./Reveal";
import { EARLY_ACCESS_FORM_URL, SITE } from "../content/site";

export default function Hero() {
  return (
    <section className="grain relative overflow-hidden pt-16 md:pt-[72px]">
      <div className="wrap relative grid items-center gap-14 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <Reveal>
            <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-stone">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-bright opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Erken erişim açık
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="serif mt-6 text-[60px] sm:text-[92px] lg:text-[100px] xl:text-[118px]">
              Tek cümle yaz,
              <br />
              <em>faturan</em> kesilsin.
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-stone sm:text-[19px]">
              Form yok, menü yok, muhasebe ekranı yok. Kime ne kadar keseceğini yaz; finla
              alıcıyı bulur, vergiyi hesaplar ve faturayı GİB onaylı entegratör üzerinden
              resmîleştirir.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" id="indir">
              <a
                href={EARLY_ACCESS_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-ink py-4 pl-7 pr-5 text-cream transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                <span className="text-[15px] font-semibold">Erken erişime katıl</span>
                <span
                  aria-hidden
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-cream/15 transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
              <a
                href="#nasil-calisir"
                className="text-[15px] font-medium text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink"
              >
                Nasıl çalışır?
              </a>
            </div>
            <p className="mt-4 text-sm text-stone">
              Davetler kayıt sırasına göre gönderiliyor.
            </p>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <SentenceInvoice />
        </Reveal>
      </div>

      {/* trust strip, printed like the foot of a receipt */}
      <div className="wrap relative">
        <div className="flex flex-col gap-2 border-t border-rule py-5 font-mono text-[11px] uppercase tracking-[0.12em] text-stone sm:flex-row sm:items-center sm:justify-between">
          {SITE.trust.map((t, i) => (
            <span key={t} className="flex items-center gap-2">
              <span className="text-ink/30">{String(i + 1).padStart(2, "0")}</span>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
