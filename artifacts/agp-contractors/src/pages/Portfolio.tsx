import { useMeta } from "@/lib/useMeta";
import { useState, useEffect, useCallback } from "react";
import { Layout } from "@/components/layout/Layout";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Project = {
  id: number;
  category: string;
  src: string;
  alt: string;
  pos: string;
};

function Carousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => setIndex((i) => (i - 1 + projects.length) % projects.length), [projects.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % projects.length), [projects.length]);

  useEffect(() => {
    setIndex(0);
  }, [projects]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  const current = projects[index];

  return (
    <div className="w-full">
      {/* Main image */}
      <div className="relative w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl" style={{ height: "70vh", minHeight: 420 }}>
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="w-full h-full object-cover transition-opacity duration-300"
          style={{ objectPosition: current.pos }}
        />

        {/* Caption bar */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-8 pt-16 pb-6 flex items-end justify-between">
          <p className="text-white font-semibold text-lg drop-shadow">{current.alt}</p>
          <span className="text-white/80 text-sm font-medium tabular-nums">{index + 1} / {projects.length}</span>
        </div>

        {/* Prev button */}
        {projects.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 hover:bg-white text-[#253252] rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            >
              <ChevronLeft className="w-8 h-8" strokeWidth={2.5} />
            </button>

            {/* Next button */}
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/90 hover:bg-white text-[#253252] rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            >
              <ChevronRight className="w-8 h-8" strokeWidth={2.5} />
            </button>
          </>
        )}
      </div>

      {/* Dot navigation */}
      {projects.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Go to image ${i + 1}`}
              className={`rounded-full transition-all duration-200 ${
                i === index
                  ? "bg-primary w-8 h-3"
                  : "bg-gray-300 hover:bg-gray-400 w-3 h-3"
              }`}
            />
          ))}
        </div>
      )}

      {/* Arrow key hint */}
      <p className="text-center text-gray-400 text-sm mt-4">
        Use arrow keys or click the buttons to browse
      </p>
    </div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  useMeta({
    title: "Project Portfolio | New Construction Exterior Work | AGP Contractors",
    description: "Browse completed roofing, siding, decking, gutter, and window projects by AGP Contractors — delivering exterior packages for production and custom home builders in Upstate SC and Western NC.",
    canonical: "/portfolio",
  });

  const categories = [
    { id: "all",     label: "All Projects" },
    { id: "siding",  label: "Siding" },
    { id: "roofing", label: "Roofing" },
    { id: "gutters", label: "Gutters" },
    { id: "windows", label: "Windows" },
    { id: "decks",   label: "Decks" },
  ];

  const projects: Project[] = [
    { id: 1,  category: "siding",  src: "/images/portfolio-siding-1.jpg",  alt: "Cedar siding and stone — full exterior view",                   pos: "center 65%" },
    { id: 2,  category: "siding",  src: "/images/portfolio-siding-2.jpg",  alt: "Board & batten siding with dormer and garage",                  pos: "center 30%" },
    { id: 3,  category: "siding",  src: "/images/portfolio-siding-3.jpg",  alt: "Natural wood lap siding corner detail",                         pos: "center center" },
    { id: 4,  category: "siding",  src: "/images/portfolio-siding-4.jpg",  alt: "Cedar siding soffit and timber-frame entry",                    pos: "center 40%" },
    { id: 5,  category: "siding",  src: "/images/portfolio-siding-5.jpg",  alt: "Mixed siding — wood, board & batten, and stone",                pos: "center center" },
    { id: 6,  category: "siding",  src: "/images/portfolio-siding-6.jpg",  alt: "Natural wood lap siding in warm sunlight",                      pos: "center center" },
    { id: 7,  category: "roofing", src: "/images/portfolio-roofing-1.jpg", alt: "Architectural shingle roofing with timber-frame gable detail",  pos: "center center" },
    { id: 8,  category: "siding",  src: "/images/portfolio-siding-7.jpg",  alt: "Brick and board & batten siding — front elevation",             pos: "center top" },
    { id: 9,  category: "siding",  src: "/images/portfolio-siding-8.jpg",  alt: "Brick exterior with mixed siding — corner elevation",           pos: "center top" },
    { id: 10, category: "siding",  src: "/images/portfolio-siding-9.jpg",  alt: "White lap siding with brick — rear elevation",                  pos: "center top" },
  ];

  const filtered = projects.filter((p) => activeCategory === "all" || p.category === activeCategory);
  const isEmpty = filtered.length === 0;

  return (
    <Layout>
      <div className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-5xl font-black mb-6">Our Work</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Browse our portfolio of completed projects for top builders in Upstate SC and Western NC.
          </p>
        </div>
      </div>

      <div className="py-16 container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Carousel or empty state */}
        {isEmpty ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-5">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5M4.5 3h15A1.5 1.5 0 0121 4.5v15A1.5 1.5 0 0119.5 21h-15A1.5 1.5 0 013 19.5v-15A1.5 1.5 0 014.5 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#253252] mb-2">Photos Coming Soon</h3>
            <p className="text-gray-500 max-w-sm">
              We're compiling our best {categories.find((c) => c.id === activeCategory)?.label.toLowerCase()} project photos. Check back soon.
            </p>
          </div>
        ) : (
          <Carousel key={activeCategory} projects={filtered} />
        )}
      </div>
    </Layout>
  );
}
