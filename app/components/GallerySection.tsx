import Image from "next/image";

type GallerySectionProps = {
  isLight: boolean;
  displayFontClass: string;
  gallery: string[];
  onOpenImage: (index: number) => void;
};

export function GallerySection({
  isLight,
  displayFontClass,
  gallery,
  onOpenImage,
}: GallerySectionProps) {
  return (
    <section id="gallery" className={`py-20 ${isLight ? "bg-[#f7efd9]" : "bg-[#1b2c24]"}`}>
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <p className="mb-3 text-center text-xs font-black uppercase tracking-[0.24em] text-[#d84a32]">Suasana Naffil</p>
        <h2 className={`${displayFontClass} text-center text-3xl ${isLight ? "text-[#263b2d]" : "text-[#f7efd9]"} md:text-5xl`}>
          Galeri Kami
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {gallery.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              aria-label={`Buka galeri ${index + 1}`}
              onClick={() => onOpenImage(index)}
              className={`relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border-4 text-left shadow-[5px_5px_0_rgba(38,59,45,0.16)] transition duration-300 hover:-translate-y-1 ${isLight ? "border-[#fff8e8]" : "border-[#24392e]"}`}
            >
              <Image
                src={src}
                alt={`Galeri ${index + 1}`}
                fill
                className="object-cover transition duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
