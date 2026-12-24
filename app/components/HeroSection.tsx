import Image from "next/image";

type HeroSectionProps = {
  isLight: boolean;
  accentTextClass: string;
  accentSoftTextClass: string;
  displayFontClass: string;
};

export function HeroSection({
  isLight,
  accentTextClass,
  accentSoftTextClass,
  displayFontClass,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className={`retro-dots relative isolate overflow-hidden ${
        isLight ? "bg-[#f7efd9]" : "bg-[#1b2c24]"
      }`}
    >
      <div className="pointer-events-none absolute -left-24 top-32 h-64 w-64 rounded-full border-[24px] border-[#d9a441]/15 md:h-96 md:w-96" />
      <div className="pointer-events-none absolute right-[-5rem] top-24 h-52 w-52 rounded-full bg-[#d84a32]/10 md:right-10 md:top-32 md:h-72 md:w-72" />
      <div className="mx-auto grid min-h-[88svh] w-full max-w-6xl items-center gap-8 px-5 pb-16 pt-28 md:grid-cols-[1fr_1.05fr] md:px-8 md:pb-20 md:pt-28">
        <div className="relative z-10 text-center md:text-left">
          <p
            className={`mb-5 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-current px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] ${accentSoftTextClass}`}
          >
            <span className="h-2 w-2 rounded-full bg-[#d84a32]" />
            Hangatnya rasa Nusantara
          </p>
          <h1
            className={`${displayFontClass} mx-auto max-w-xl text-5xl font-bold leading-[1.05] tracking-tight md:mx-0 md:text-7xl`}
          >
            Makan enak,
            <br />
            <span className={`italic ${accentTextClass}`}>cerita</span> panjang.
          </h1>
          <p
            className={`mx-auto mt-5 max-w-lg text-sm leading-7 md:mx-0 md:text-base ${
              isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"
            }`}
          >
            Rasa rumahan, racikan khas, dan suasana hangat untuk setiap momen
            makan bersama di Naffil Cafe &amp; Resto.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#menu-pdf-cta"
              className="retro-button rounded-full bg-[#d84a32] px-7 py-3.5 text-sm font-extrabold text-[#fff8e8] shadow-[4px_4px_0_#263b2d] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#263b2d]"
            >
              Jelajahi Menu <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#about"
              className={`rounded-full border-2 px-7 py-3.5 text-sm font-bold transition hover:-translate-y-0.5 ${
                isLight
                  ? "border-[#263b2d] text-[#263b2d] hover:bg-[#263b2d] hover:text-[#fff8e8]"
                  : "border-[#f7efd9]/70 text-[#f7efd9] hover:bg-[#f7efd9] hover:text-[#263b2d]"
              }`}
            >
              Kenali Naffil
            </a>
          </div>
          <p
            className={`mt-8 text-xs font-bold uppercase tracking-[0.14em] ${
              isLight ? "text-[#263b2d]/55" : "text-[#f7efd9]/55"
            }`}
          >
            Buka setiap hari <span className="mx-2 text-[#d84a32]">✳</span> 10.00–22.00 WITA
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px]">
          <div
            className={`absolute inset-[8%] rotate-[-7deg] rounded-[48%_52%_42%_58%/54%_40%_60%_46%] ${
              isLight ? "bg-[#e6b653]" : "bg-[#d84a32]/80"
            }`}
          />
          <div className="relative aspect-square">
            <Image
              src="/images/hero-image.png"
              alt="Aneka hidangan khas Naffil Cafe & Resto"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 540px"
              className="object-contain drop-shadow-[0_18px_12px_rgba(38,59,45,0.2)]"
            />
          </div>
          <div
            className={`absolute -bottom-2 left-2 rotate-[-7deg] rounded-xl border-2 border-[#263b2d] px-4 py-3 shadow-[4px_4px_0_#263b2d] md:bottom-6 md:left-0 ${
              isLight ? "bg-[#fff8e8] text-[#263b2d]" : "bg-[#f7efd9] text-[#263b2d]"
            }`}
          >
            <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#d84a32]">
              Mampir, yuk!
            </span>
            <span className={`${displayFontClass} text-lg font-bold`}>Enak bareng-bareng</span>
          </div>
          <span
            aria-hidden="true"
            className="absolute -right-1 top-4 rotate-12 text-5xl text-[#d84a32] md:right-0 md:top-8 md:text-7xl"
          >
            ✳
          </span>
        </div>
      </div>
      <div
        className={`border-y-2 border-dashed py-3 text-center text-[10px] font-black uppercase tracking-[0.25em] ${
          isLight
            ? "border-[#263b2d]/20 bg-[#e8d9b7] text-[#263b2d]"
            : "border-[#f7efd9]/20 bg-[#24392e] text-[#f7efd9]"
        }`}
      >
        Masakan Nusantara <span className="mx-3 text-[#d84a32]">✳</span> Sajian penuh cerita
        <span className="mx-3 text-[#d84a32]">✳</span> Selalu ada tempat untukmu
      </div>
    </section>
  );
}
