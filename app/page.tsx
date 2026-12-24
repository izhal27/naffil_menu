"use client";

import { Manrope, Playfair_Display } from "next/font/google";
import { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { gallery, menuCards, serviceCards, whyChoose } from "./components/data";
import { GallerySection } from "./components/GallerySection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { MenuSection } from "./components/MenuSection";
import { SiteFooter } from "./components/SiteFooter";
import { WhyChooseSection } from "./components/WhyChooseSection";

const displayFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
});
const bodyFont = Manrope({ subsets: ["latin"], weight: ["400", "500", "700"] });
const gallerySlides = gallery.map((src) => ({ src }));

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [themeLoaded, setThemeLoaded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideNavbar, setHideNavbar] = useState(false);

  const isLight = theme === "light";
  const accentTextClass = isLight ? "text-[#d84a32]" : "text-[#e6b653]";
  const accentSoftTextClass = isLight ? "text-[#63733a]" : "text-[#e6b653]";
  const accentHoverClass = isLight
    ? "hover:text-[#d84a32]"
    : "hover:text-[#e6b653]";

  useEffect(() => {
    const saved = window.localStorage.getItem("naffil-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
    setThemeLoaded(true);
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;
    window.localStorage.setItem("naffil-theme", theme);
  }, [theme, themeLoaded]);

  useEffect(() => {
    let previousY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > previousY;

      if (currentY < 40) {
        setHideNavbar(false);
      } else if (scrollingDown) {
        setHideNavbar(true);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }

      previousY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileMenuOpen]);

  return (
    <main
      className={`theme-smooth ${bodyFont.className} ${isLight ? "bg-[#f7efd9] text-[#263b2d]" : "naffil-dark text-[#f7efd9]"}`}
    >
      <Header
        isLight={isLight}
        hideNavbar={hideNavbar}
        mobileMenuOpen={mobileMenuOpen}
        accentHoverClass={accentHoverClass}
        displayFontClass={displayFont.className}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onToggleTheme={() => setTheme(isLight ? "dark" : "light")}
      />

      <HeroSection
        isLight={isLight}
        accentTextClass={accentTextClass}
        accentSoftTextClass={accentSoftTextClass}
        displayFontClass={displayFont.className}
      />

      <AboutSection
        isLight={isLight}
        accentTextClass={accentTextClass}
        displayFontClass={displayFont.className}
        serviceCards={serviceCards}
      />

      <MenuSection
        isLight={isLight}
        displayFontClass={displayFont.className}
        menuCards={menuCards}
      />

      <WhyChooseSection
        isLight={isLight}
        displayFontClass={displayFont.className}
        whyChoose={whyChoose}
      />

      <GallerySection
        isLight={isLight}
        displayFontClass={displayFont.className}
        gallery={gallery}
        onOpenImage={(index) => setLightboxIndex(index)}
      />

      <ContactSection
        isLight={isLight}
        accentHoverClass={accentHoverClass}
        displayFontClass={displayFont.className}
      />

      <SiteFooter isLight={isLight} />

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={gallerySlides}
        controller={{ closeOnBackdropClick: true }}
        styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.78)" } }}
      />
    </main>
  );
}
