import { useMeta } from "@/lib/useMeta";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ZoomIn, X } from "lucide-react";

export function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useMeta({
    title: "Project Portfolio | New Construction Exterior Work | AGP Contractors",
    description: "Browse completed roofing, siding, decking, gutter, and window projects by AGP Contractors — delivering exterior packages for production and custom home builders in Upstate SC and Western NC.",
    canonical: "/portfolio",
  });

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "siding", label: "Siding" },
    { id: "roofing", label: "Roofing" },
    { id: "gutters", label: "Gutters" },
    { id: "windows", label: "Windows" },
    { id: "decks", label: "Decks" },
  ];

  const projects = [
    { id: 1,  category: "siding",   src: "/images/portfolio-siding-1.jpg",   thumb: "/images/portfolio-siding-1-thumb.jpg",   alt: "Cedar siding and stone — full exterior view",                    pos: "center 65%" },
    { id: 2,  category: "siding",   src: "/images/portfolio-siding-2.jpg",   thumb: "/images/portfolio-siding-2-thumb.jpg",   alt: "Board & batten siding detail with dormer and garage",             pos: "center 30%" },
    { id: 3,  category: "siding",   src: "/images/portfolio-siding-3.jpg",   thumb: "/images/portfolio-siding-3-thumb.jpg",   alt: "Natural wood lap siding corner detail",                           pos: "center center" },
    { id: 4,  category: "siding",   src: "/images/portfolio-siding-4.jpg",   thumb: "/images/portfolio-siding-4-thumb.jpg",   alt: "Cedar siding soffit and timber-frame entry",                      pos: "center 40%" },
    { id: 5,  category: "siding",   src: "/images/portfolio-siding-5.jpg",   thumb: "/images/portfolio-siding-5-thumb.jpg",   alt: "Mixed siding — wood, board & batten, and stone",                  pos: "center center" },
    { id: 6,  category: "siding",   src: "/images/portfolio-siding-6.jpg",   thumb: "/images/portfolio-siding-6-thumb.jpg",   alt: "Natural wood lap siding in warm sunlight — close detail",         pos: "center center" },
    { id: 7,  category: "roofing",  src: "/images/portfolio-roofing-1.jpg",  thumb: "/images/portfolio-roofing-1-thumb.jpg",  alt: "Architectural shingle roofing with timber-frame gable detail",    pos: "center center" },
    { id: 8,  category: "siding",   src: "/images/portfolio-siding-7.jpg",   thumb: "/images/portfolio-siding-7-thumb.jpg",   alt: "Brick and board & batten siding — front elevation",               pos: "center top" },
    { id: 9,  category: "siding",   src: "/images/portfolio-siding-8.jpg",   thumb: "/images/portfolio-siding-8-thumb.jpg",   alt: "Brick exterior with mixed siding — corner elevation",             pos: "center top" },
    { id: 10, category: "siding",   src: "/images/portfolio-siding-9.jpg",   thumb: "/images/portfolio-siding-9-thumb.jpg",   alt: "White lap siding with brick — rear elevation under construction",  pos: "center top" },
  ];

  const getFilteredProjects = (catId: string) =>
    projects.filter((p) => catId === "all" || p.category === catId);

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

      <div className="py-16 container mx-auto px-4 md:px-6">
        <Tabs defaultValue="all" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent justify-center">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="px-6 py-3 rounded-full data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:bg-gray-100 text-sm font-semibold transition-all"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => {
            const filtered = getFilteredProjects(cat.id);
            return (
              <TabsContent key={cat.id} value={cat.id} className="mt-0">
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 text-center">
                    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-5">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5M4.5 3h15A1.5 1.5 0 0121 4.5v15A1.5 1.5 0 0119.5 21h-15A1.5 1.5 0 013 19.5v-15A1.5 1.5 0 014.5 3z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-[#253252] mb-2">Photos Coming Soon</h3>
                    <p className="text-gray-500 max-w-sm">We're compiling our best {cat.label.toLowerCase()} project photos. Check back soon.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map((project) => (
                      <div 
                        key={project.id} 
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all"
                        onClick={() => setSelectedImage(project.src)}
                      >
                        <img 
                          src={project.thumb} 
                          alt={project.alt} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          style={{ objectPosition: project.pos }}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-[#253252]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <ZoomIn className="text-white w-10 h-10 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl w-[95vw] p-1 bg-black border-none rounded-none shadow-2xl [&>button]:hidden">
          {selectedImage && (
            <div className="relative w-full h-auto max-h-[85vh] flex items-center justify-center overflow-hidden">
              <img 
                src={selectedImage} 
                alt="Enlarged project view" 
                className="max-w-full max-h-[85vh] object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-50 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-gray-900" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
