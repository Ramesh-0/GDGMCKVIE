import { useMemo, useState } from "react";
import SectionReveal from "../components/SectionReveal";
import SectionTitle from "../components/SectionTitle";
import GalleryGrid from "../components/GalleryGrid";
import { galleryItems } from "../data/gallery";

function GalleryPage() {
  const categories = useMemo(
    () => ["All", ...new Set(galleryItems.map((item) => item.category))],
    []
  );

  const [activeCategory, setActiveCategory] = useState("All");

  const visibleItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="mx-auto w-[92%] max-w-7xl pb-14">
      <SectionReveal className="section-shell" cursorTheme="yellow">
        <SectionTitle
          eyebrow="Gallery"
          title="Snapshots From Our Campus Tech Journey"
          subtitle="From coding marathons to spotlight talks, explore the moments that define GDG MCKVIE."
        />

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeCategory === category
                  ? "border-gBlue/60 bg-gradient-to-r from-gBlue/25 to-gGreen/25 text-white"
                  : "border-white/15 text-slate-300 hover:border-gYellow/50 hover:text-white"
              }`}
              data-cursor="button"
            >
              {category}
            </button>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="section-shell mt-8" delay={0.1} cursorTheme="blue">
        <GalleryGrid items={visibleItems} />
      </SectionReveal>
    </div>
  );
}

export default GalleryPage;
