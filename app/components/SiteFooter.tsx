import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

type SiteFooterProps = {
  isLight: boolean;
};

export function SiteFooter({ isLight }: SiteFooterProps) {
  return (
    <footer
      className={`border-t py-6 text-center text-sm ${
        isLight
          ? "border-[#263b2d]/20 bg-[#63733a] text-[#f7efd9]/85"
          : "border-[#e6b653]/10 bg-[#17251e] text-[#f7efd9]/75"
      }`}
    >
      <p className="mb-2">
        © 2025 Coded with ☕ &amp; <span className="text-[#e6b653]">❤️</span> by{" "}
        <span className="font-medium">Risal Walangadi</span>
      </p>
      <div className="flex justify-center gap-6 text-xl">
        <a
          href="https://wa.me/+6282197339862?text=Assalamualaikum+Warahmatullahi+Wabarakatuh."
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e6b653]"
        >
          <FaWhatsapp />
        </a>
        <a
          href="https://facebook.com/izhal.gooner"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e6b653]"
        >
          <FaFacebook />
        </a>
        <a
          href="https://instagram.com/izhal.gooner"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e6b653]"
        >
          <FaInstagram />
        </a>
        <a
          href="https://tiktok.com/@izhal_gooner"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e6b653]"
        >
          <FaTiktok />
        </a>
      </div>
    </footer>
  );
}
