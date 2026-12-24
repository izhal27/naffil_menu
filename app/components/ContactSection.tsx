"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

type ContactSectionProps = {
  isLight: boolean;
  accentHoverClass: string;
  displayFontClass: string;
};

export function ContactSection({
  isLight,
  accentHoverClass,
  displayFontClass,
}: ContactSectionProps) {
  const trackContactClick = (label: string) => {
    window.gtag?.("event", "contact_click", {
      event_category: "engagement",
      event_label: label,
    });
  };

  return (
    <section
      id="contact"
      className={`py-20 ${isLight ? "bg-[#e8d9b7]" : "bg-[#24392e]"}`}
    >
      <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 md:grid-cols-2 md:px-8">
        <div
          className={`rounded-[1.5rem] border-2 p-6 shadow-[5px_5px_0_rgba(38,59,45,0.12)] ${isLight ? "border-[#263b2d]/15 bg-[#fff8e8]" : "border-[#e6b653]/15 bg-[#1b2c24]"}`}
        >
          <h3
            className={`${displayFontClass} text-2xl ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"}`}
          >
            Kontak Kami
          </h3>
          <p
            className={`mt-3 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            Depan Kampus 4 UNG, Moutong, Kec. Tilongkabila, Kabupaten Bone
            Bolango, Gorontalo.
          </p>
          <p
            className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            Jam Buka: 10:00 - 22:00 WITA
          </p>
          <p
            className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            WhatsApp:
          </p>
          <p
            className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            +62 852-4006-1230
          </p>
          <p
            className={`mt-2 text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            +62 821-9501-9091
          </p>
        </div>

        <div
          className={`rounded-[1.5rem] border-2 p-6 shadow-[5px_5px_0_rgba(38,59,45,0.12)] ${isLight ? "border-[#263b2d]/15 bg-[#fff8e8]" : "border-[#e6b653]/15 bg-[#1b2c24]"}`}
        >
          <p
            className={`text-sm ${isLight ? "text-[#263b2d]/75" : "text-[#f7efd9]/75"}`}
          >
            Untuk daftar menu lengkap, buka PDF yang sudah tersedia.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/menu"
              onClick={() => trackContactClick("buka_pdf_menu")}
              className="retro-button rounded-full bg-[#d84a32] px-6 py-3 text-sm font-extrabold text-[#fff8e8] shadow-[4px_4px_0_#263b2d] hover:bg-[#c43e29]"
            >
              Buka PDF Menu
            </Link>
            <a
              href="https://wa.me/+6285240061230?text=Halo,+saya+ingin+bertanya."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactClick("reservasi_whatsapp")}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition hover:-translate-y-0.5 ${
                isLight
                  ? "border-2 border-[#63733a] bg-[#63733a]/10 text-[#405329] hover:bg-[#63733a]/20"
                  : "border-2 border-[#9fbd70] bg-[#9fbd70]/10 text-[#d9edbd] hover:bg-[#9fbd70]/20"
              }`}
            >
              <FaWhatsapp aria-hidden="true" className="text-lg" />
              Reservasi via WhatsApp
              <FiArrowUpRight aria-hidden="true" className="text-base" />
            </a>
          </div>
          <p
            className={`mt-3 text-xs ${isLight ? "text-[#263b2d]/65" : "text-[#f7efd9]/65"}`}
          >
            WhatsApp akan terbuka di aplikasi atau browser Anda.
          </p>
          <div className="mt-4">
            <p
              className={`text-sm ${isLight ? "text-[#263b2d]/80" : "text-[#f7efd9]/80"}`}
            >
              Ikuti kami di media sosial
            </p>
            <div className="mt-3 flex gap-6 text-2xl">
              <a
                href="https://www.facebook.com/profile.php?id=61566458211542"
                target="_blank"
                rel="noopener noreferrer"
                className={accentHoverClass}
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com/naffilcaferesto"
                target="_blank"
                rel="noopener noreferrer"
                className={accentHoverClass}
              >
                <FaInstagram />
              </a>
              <a
                href="https://tiktok.com/@naffil.cafe.resto"
                target="_blank"
                rel="noopener noreferrer"
                className={accentHoverClass}
              >
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
