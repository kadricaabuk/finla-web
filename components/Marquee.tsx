const COMMANDS = [
  "Yılmaz İnşaat'a 10.000 TL + KDV fatura kes",
  "Bu ay kestiğim faturaları göster",
  "Gelen son faturayı kabul et",
  "Geçen ayın faturalarını Excel'e dök",
  "500 dolarlık danışmanlık faturası kes",
  "Ödenmemiş faturaları listele",
  "Mart'tan bu yana toplam ciro ne kadar?",
  "KDV istisnalı ihracat faturası oluştur",
];

/** One slow ink band of real finla commands, set like pull quotes. */
export default function Marquee() {
  const doubled = [...COMMANDS, ...COMMANDS];
  return (
    <section aria-label="Örnek finla komutları" className="overflow-hidden bg-ink py-7 text-cream md:py-9">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex w-max shrink-0 animate-marquee items-center">
          {doubled.map((cmd, i) => (
            <span
              key={`${cmd}-${i}`}
              aria-hidden={i >= COMMANDS.length}
              className="flex shrink-0 items-center whitespace-nowrap font-serif text-[26px] italic tracking-[-0.01em] md:text-[34px]"
            >
              “{cmd}”
              <span aria-hidden className="mx-8 font-sans text-[14px] not-italic text-cream/30 md:mx-12">
                ✳
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
