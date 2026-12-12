import Reveal from "./Reveal";
import { CONTACT_EMAIL, EARLY_ACCESS_FORM_URL } from "../content/site";

export default function Footer() {
  return (
    <>
      {/* final CTA */}
      <section className="grain relative overflow-hidden border-t border-rule py-24 md:py-40">
        <div className="wrap relative text-center">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone">Son not</p>
            <h2 className="serif mx-auto mt-8 max-w-5xl text-[56px] sm:text-[88px] md:text-[112px]">
              Son faturanı <em className="text-stone">form doldurarak</em> kestin.
            </h2>
            <p className="mx-auto mt-8 max-w-md text-lg text-stone">
              Bir sonrakini finla&apos;ya yaz. Erken erişim listesine katıl, davetin geldiğinde
              ilk faturanı sohbetten kes.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-10 flex justify-center">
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
            </div>
            <p className="mt-6 font-mono text-[11px] text-stone">
              kredi kartı gerekmez · davetler kayıt sırasına göre
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="overflow-hidden bg-ink pb-8 pt-16 text-cream">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
            <div className="max-w-xs">
              <span className="text-2xl font-extrabold tracking-[-0.04em]">finla</span>
              <p className="mt-3 text-sm leading-relaxed text-cream/45">
                Türkiye&apos;deki serbest çalışanlar ve KOBİ&apos;ler için yapay zekâ
                destekli e-fatura asistanı.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-4 inline-block text-sm text-cream/45 underline decoration-white/20 underline-offset-4 transition-colors hover:text-cream hover:decoration-white/60"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <div className="grid grid-cols-2 gap-10 text-sm sm:gap-16">
              <div>
                <p className="mb-3 font-semibold text-cream/85">Ürün</p>
                <ul className="space-y-2.5 text-cream/45">
                  <li><a href="#ozellikler" className="transition-colors hover:text-cream">Özellikler</a></li>
                  <li><a href="#nasil-calisir" className="transition-colors hover:text-cream">Nasıl çalışır</a></li>
                  <li><a href="#guvenlik" className="transition-colors hover:text-cream">Güvenlik</a></li>
                  <li><a href="#sss" className="transition-colors hover:text-cream">SSS</a></li>
                </ul>
              </div>
              <div>
                <p className="mb-3 font-semibold text-cream/85">Şirket</p>
                <ul className="space-y-2.5 text-cream/45">
                  <li><a href="#teknoloji" className="transition-colors hover:text-cream">Teknoloji</a></li>
                  <li><a href="#kimler-icin" className="transition-colors hover:text-cream">Kimler için</a></li>
                  <li><a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-cream">İletişim</a></li>
                </ul>
              </div>
            </div>
          </div>

          <p
            aria-hidden
            className="mt-16 select-none text-center text-[31vw] font-extrabold leading-[0.78] tracking-[-0.07em] text-cream/[0.07] lg:text-[22rem]"
          >
            finla
          </p>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-6 text-[13px] text-cream/50 md:flex-row md:items-center">
            <span>© 2026 finla. Tüm hakları saklıdır.</span>
            <span>Bodrum&apos;da yazıldı. Kahveyle, tek cümleyle.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
