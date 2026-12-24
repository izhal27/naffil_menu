import Image from "next/image";
import { WhyChooseItem } from "./data";

type WhyChooseSectionProps = {
  isLight: boolean;
  displayFontClass: string;
  whyChoose: WhyChooseItem[];
};

export function WhyChooseSection({
  isLight,
  displayFontClass,
  whyChoose,
}: WhyChooseSectionProps) {
  return (
    <section className={`py-20 ${isLight ? "bg-[#63733a]" : "bg-[#17251e]"}`}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="mb-3 text-center text-xs font-black uppercase tracking-[0.24em] text-[#e6b653]">Alasan untuk datang lagi</p>
        <h2 className={`${displayFontClass} text-center text-3xl text-[#f7efd9] md:text-5xl`}>
          Kenapa Memilih Naffil
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {whyChoose.map((item) => (
            <div
              key={item.text}
              className={`rounded-[1.4rem] border-2 p-5 text-center transition duration-300 hover:-translate-y-1 ${isLight ? "border-[#f7efd9]/25 bg-[#f7efd9]/10" : "border-[#e6b653]/20 bg-[#24392e]"}`}
            >
              <div
                className={`mx-auto mb-3 inline-flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 ${isLight ? "border-[#e6b653] bg-[#e6b653] text-[#263b2d]" : "border-[#e6b653]/50 bg-[#e6b653]/15 text-[#e6b653]"}`}
              >
                <Image
                  src={isLight ? item.iconLight : item.iconDark}
                  alt=""
                  width={26}
                  height={26}
                  className="h-[26px] w-[26px]"
                />
              </div>
              <p className="text-base leading-snug text-[#f7efd9]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
