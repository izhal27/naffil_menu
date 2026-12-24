"use client";

import Image from "next/image";
import Link from "next/link";
import { MenuCard } from "./data";

type MenuSectionProps = {
  isLight: boolean;
  displayFontClass: string;
  menuCards: MenuCard[];
};

export function MenuSection({ isLight, displayFontClass, menuCards }: MenuSectionProps) {
  const trackMenuPdfClick = () => {
    window.gtag?.("event", "contact_click", {
      event_category: "engagement",
      event_label: "lihat_menu_pdf_lengkap",
    });
  };

  return (
    <section id="menu" className={`retro-dots py-20 ${isLight ? "bg-[#e8d9b7]" : "bg-[#24392e]"}`}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="mb-3 text-center text-xs font-black uppercase tracking-[0.24em] text-[#d84a32]">Dari dapur kami</p>
        <h2 className={`${displayFontClass} text-center text-3xl ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"} md:text-5xl`}>
          Menu Unggulan
        </h2>
        <p className={`mx-auto mt-3 max-w-2xl text-center text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/70"}`}>
          Pilihan menu unggulan dengan perpaduan rasa klasik dan presentasi modern.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {menuCards.map((item) => (
            <article
              key={item.name}
              className={`overflow-hidden rounded-[1.4rem] border-2 shadow-[5px_5px_0_rgba(38,59,45,0.12)] transition duration-300 hover:-translate-y-1 ${isLight ? "border-[#263b2d]/15 bg-[#fff8e8]" : "border-[#e6b653]/15 bg-[#1b2c24]"}`}
            >
              <div className="relative aspect-square">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className={`${displayFontClass} text-lg ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"}`}>{item.name}</h3>
                <p className={`mt-1 text-xs ${isLight ? "text-[#263b2d]/70" : "text-[#f7efd9]/70"}`}>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div id="menu-pdf-cta" className="mt-8 text-center">
          <Link
            href="/menu"
            onClick={trackMenuPdfClick}
            className="retro-button rounded-full bg-[#d84a32] px-7 py-3.5 text-sm font-extrabold text-[#fff8e8] shadow-[4px_4px_0_#263b2d] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#263b2d]"
          >
            Lihat Menu PDF Lengkap
          </Link>
        </div>
      </div>
    </section>
  );
}
