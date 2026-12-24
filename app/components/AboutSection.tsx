import Image from "next/image";
import { ServiceCard } from "./data";

type AboutSectionProps = {
  isLight: boolean;
  accentTextClass: string;
  displayFontClass: string;
  serviceCards: ServiceCard[];
};

export function AboutSection({
  isLight,
  accentTextClass,
  displayFontClass,
  serviceCards,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className={`retro-dots border-y-2 py-20 ${isLight ? "border-[#263b2d]/10 bg-[#f7efd9]" : "border-[#e6b653]/10 bg-[#1b2c24]"}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 text-center md:px-8">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-[#d84a32]">Cerita kami</p>
        <h2 className={`${displayFontClass} text-3xl ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"} md:text-5xl`}>
          Dari Awal yang Sederhana, Kini Jadi Tempat{" "}
          <span className={accentTextClass}>Favorit</span>
        </h2>
        <p className={`mx-auto mt-4 max-w-3xl text-sm leading-7 md:text-base ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/70"}`}>
          Berawal dari semangat menyajikan rasa rumahan yang autentik, Naffil Cafe & Resto tumbuh jadi tempat favorit
          untuk makan bersama, nongkrong santai, hingga kumpul komunitas.
        </p>
        <div
          className={`mx-auto mt-8 max-w-3xl rounded-2xl border-2 border-dashed p-5 ${isLight ? "border-[#63733a]/40 bg-[#e8d9b7]" : "border-[#e6b653]/30 bg-[#24392e]"}`}
        >
          <p className={`text-sm ${accentTextClass}`}>Misi Kami</p>
          <p className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/80" : "text-[#f7efd9]/75"}`}>
            Menciptakan pengalaman makan yang berkesan, satu hidangan dalam satu waktu.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {serviceCards.map((item) => (
            <article
              key={item.title}
              className={`overflow-hidden rounded-[1.4rem] border-2 text-left shadow-[5px_5px_0_rgba(38,59,45,0.12)] transition duration-300 hover:-translate-y-1 ${isLight ? "border-[#263b2d]/15 bg-[#fff8e8]" : "border-[#e6b653]/15 bg-[#24392e]"}`}
            >
              <div className="relative aspect-square">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className={`${displayFontClass} text-lg ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"}`}>{item.title}</h3>
                <p className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/70"}`}>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
