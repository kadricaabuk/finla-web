import FaceLockDemo from "./FaceLockDemo";
import Reveal from "./Reveal";

const ITEMS = [
  {
    title: "Şifreli kimlik kasası",
    desc: "Entegratör kimlik bilgilerin, yalnızca sunucuda çözülebilen şifreli bir kasada saklanır. Uygulamaya hiç inmez.",
  },
  {
    title: "Face ID ile uygulama kilidi",
    desc: "Uygulama arka plana geçince kilitlenir; dönüşte Face ID veya biyometrik doğrulama ister.",
  },
  {
    title: "Telefon, SMS kodu, PIN",
    desc: "Şifre ezberi yok. Kaydolurken telefonuna SMS kodu gelir; doğruladıktan sonra bir PIN oluşturursun. Sonraki girişlerde telefonun ve PIN’in yeter.",
  },
  {
    title: "Oturum yalnızca cihazında",
    desc: "Oturum anahtarları cihazının güvenli deposunda tutulur; her istek kısa ömürlü imzalı anahtarlarla taşınır.",
  },
  {
    title: "Loglarda otomatik karartma",
    desc: "PIN, kod ve kimlik alanları sistem kayıtlarına yazılmadan önce otomatik olarak maskelenir.",
  },
  {
    title: "KVKK uyumlu",
    desc: "Verilerin yalnızca hizmeti sunmak için işlenir; üçüncü taraflarla paylaşılmaz.",
  },
];

export default function Security() {
  return (
    <section className="bg-cream-deep/60 py-20 md:py-32" id="guvenlik">
      <div className="wrap">
        <p className="folio">§ 07 · Güvenlik</p>

        <div className="mt-12 grid gap-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-24">
          <div>
            <Reveal>
              <h2 className="serif max-w-2xl text-[46px] sm:text-[64px] lg:text-[72px]">
                Fintech <em>disipliniyle</em> inşa edildi.
              </h2>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone">
                Faturaların ticari sırrındır. finla, ilk satırından itibaren buna göre yazıldı.
              </p>
            </Reveal>

            <dl className="mt-14 border-t border-ink">
              {ITEMS.map((it, i) => (
                <Reveal
                  key={it.title}
                  delay={i * 60}
                  className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[3rem_minmax(0,14rem)_minmax(0,1fr)] sm:gap-6"
                >
                  <span className="hidden font-mono text-[11px] text-stone sm:block sm:pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <dt className="font-semibold tracking-tight">{it.title}</dt>
                  <dd className="text-[15px] leading-relaxed text-stone">{it.desc}</dd>
                </Reveal>
              ))}
            </dl>
          </div>

          <Reveal delay={150} className="mx-auto w-[280px] lg:sticky lg:top-28 lg:self-start">
            <FaceLockDemo />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
