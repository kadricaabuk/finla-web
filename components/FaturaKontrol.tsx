import Reveal from "./Reveal";
import EyebrowType from "./EyebrowType";

// The free invoice checker lives in a separate app at this path (fatura-validator repo, served via multi-zones).
// A plain <a>, not next/link: cross-zone links must be hard navigations.
export const FATURA_KONTROL_PATH = "/fatura-kontrol";

// Mirrors the checker's real result row, so the preview shows exactly what the tool does.
const CHIPS: { name: string; warn?: number }[] = [
  { name: "tutar_hesapla" },
  { name: "kdv_orani_kontrol" },
  { name: "urun_kdv_eslestir", warn: 1 },
  { name: "fatura_tipi_kontrol" },
  { name: "kimlik_dogrula" },
];

export default function FaturaKontrol() {
  return (
    <section className="bg-white py-20 md:py-28" id="fatura-kontrol">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <EyebrowType className="mb-4">→ fatura_kontrol</EyebrowType>
          <h2 className="h2-display max-w-lg text-4xl sm:text-5xl">
            finla&apos;yı beklerken faturanı kontrol et.
          </h2>
          <p className="mt-4 max-w-lg text-lg text-muted">
            finla fatura keserken yaptığı kontrolleri şimdiden ücretsiz kullan: gelen ya da
            giden faturanı yükle; tutarları, KDV oranlarını, tevkifat ve iade kurallarını
            saniyeler içinde kontrol etsin.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={FATURA_KONTROL_PATH}
              className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white sm:text-base"
            >
              Faturanı kontrol et
              <span aria-hidden>→</span>
            </a>
            <span className="text-sm text-faint">Ücretsiz · kayıt gerekmez · XML, PDF, fotoğraf</span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            role="img"
            aria-label="Örnek kontrol sonucu: beş kontrolden dördü geçti, ürün–KDV eşleşmesinde bir uyarı var."
            className="rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-24px_rgba(10,10,10,0.18)] sm:p-6"
          >
            <div className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3">
              <span className="font-mono text-[12px] text-muted">ABC2026000000042.pdf</span>
              <span className="rounded-full bg-amber-soft px-2.5 py-0.5 text-[12px] font-semibold text-amber">1 uyarı</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <span key={c.name} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11.5px] text-muted">
                  {c.name}
                  {c.warn ? (
                    <span className="rounded-full bg-amber-soft px-1.5 text-amber">{c.warn}</span>
                  ) : (
                    <span className="text-signal-bright">✓</span>
                  )}
                </span>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-paper p-4">
              <p className="flex items-center gap-2 font-mono text-[11px] text-faint">
                <span className="rounded-full bg-amber-soft px-2 py-0.5 font-sans text-[12px] font-semibold text-amber">Uyarı</span>
                urun_kdv_eslestir · satır 2
              </p>
              <p className="mt-2 text-[14.5px] leading-relaxed">
                &ldquo;Ekmek&rdquo; (temel gıda) için genelde %1 uygulanır, faturada %20.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
