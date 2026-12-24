import Image from "next/image";
import { FaMoon, FaSun } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";

type HeaderProps = {
  isLight: boolean;
  hideNavbar: boolean;
  mobileMenuOpen: boolean;
  accentHoverClass: string;
  displayFontClass: string;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onToggleTheme: () => void;
};

export function Header({
  isLight,
  hideNavbar,
  mobileMenuOpen,
  accentHoverClass,
  displayFontClass,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full border-b-2 backdrop-blur-md transition-all duration-700 ease-in-out ${
        hideNavbar ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
      } ${
        isLight
          ? "border-[#263b2d]/15 bg-[#f7efd9]/90 shadow-sm shadow-[#263b2d]/10"
          : "border-[#e6b653]/20 bg-[#1b2c24]/90 shadow-sm shadow-black/25"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a
          href="#home"
          className={`flex items-center gap-2 ${          isLight ? "text-[#263b2d]" : "text-[#f7efd9]"}`}
        >
          <Image src="/images/naffil-logo.png" alt="Naffil" width={34} height={34} />
          <span className={`${displayFontClass} text-sm md:text-base`}>
            Naffil Cafe & Resto
          </span>
        </a>
        <nav
          className={`hidden items-center gap-6 text-xs font-semibold md:flex ${isLight ? "text-[#263b2d]/80" : "text-[#f7efd9]/80"}`}
        >
          <a href="#about" className={accentHoverClass}>Tentang</a>
          <a href="#menu" className={accentHoverClass}>Daftar Menu</a>
          <a href="#gallery" className={accentHoverClass}>Galeri</a>
          <a href="#contact" className={accentHoverClass}>Kontak</a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Buka menu navigasi"
            onClick={onToggleMobileMenu}
            className={`rounded p-2 md:hidden ${
              isLight
                ? "border-2 border-[#263b2d]/25 bg-[#fff8e8] text-[#263b2d]"
                : "border-2 border-[#f7efd9]/20 bg-[#f7efd9]/10 text-[#f7efd9]"
            }`}
          >
            {mobileMenuOpen ? <HiX size={20} /> : <HiMenu size={20} />}
          </button>
          <button
            type="button"
            aria-label="Ganti tema"
            onClick={onToggleTheme}
            className={`rounded p-2 transition ${
              isLight
                ? "border-2 border-[#263b2d]/25 bg-[#fff8e8] text-[#263b2d] hover:bg-[#e8d9b7]"
                : "border-2 border-[#f7efd9]/20 bg-[#f7efd9]/10 text-[#f7efd9] hover:bg-[#e6b653]/15"
            }`}
          >
            {isLight ? <FaMoon /> : <FaSun />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className={`mx-5 mb-3 rounded-lg border p-3 text-sm md:hidden ${
            isLight
              ? "border-2 border-[#263b2d]/20 bg-[#f7efd9] text-[#263b2d]"
              : "border-2 border-[#f7efd9]/15 bg-[#1b2c24] text-[#f7efd9]"
          }`}
        >
          <div className="flex flex-col gap-2">
            <a href="#about" onClick={onCloseMobileMenu} className={accentHoverClass}>Tentang</a>
            <a href="#menu" onClick={onCloseMobileMenu} className={accentHoverClass}>Daftar Menu</a>
            <a href="#gallery" onClick={onCloseMobileMenu} className={accentHoverClass}>Galeri</a>
            <a href="#contact" onClick={onCloseMobileMenu} className={accentHoverClass}>Kontak</a>
          </div>
        </nav>
      )}
    </header>
  );
}
