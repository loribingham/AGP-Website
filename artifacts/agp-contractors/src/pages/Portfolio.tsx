import { useMeta } from "@/lib/useMeta";
import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ZoomIn, X } from "lucide-react";

export function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useMeta({
    title: "Project Portfolio | Exterior Contractor Greenville SC | AGP Contractors",
    description: "Browse completed roofing, siding, decking, gutter, and window projects by AGP Contractors — serving production and custom home builders across Greenville, SC and the Carolinas.",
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

  // NOTE: Real project photos will be added here. Currently using generated placeholders.
  const projects = [
    { id: 1, category: "siding", src: "/images/portfolio-siding-1.png", alt: "Siding project 1" },
    { id: 2, category: "siding", src: "/images/portfolio-siding-2.png", alt: "Siding project 2" },
    { id: 3, category: "roofing", src: "/images/portfolio-roofing-1.png", alt: "Roofing project 1" },
    { id: 4, category: "roofing", src: "/images/portfolio-roofing-1.png", alt: "Roofing project 2" },
    { id: 5, category: "gutters", src: "/images/portfolio-gutters-1.png", alt: "Gutters project 1" },
    { id: 6, category: "gutters", src: "/images/portfolio-gutters-1.png", alt: "Gutters project 2" },
    { id: 7, category: "windows", src: "/images/portfolio-windows-1.png", alt: "Windows project 1" },
    { id: 8, category: "windows", src: "/images/portfolio-windows-1.png", alt: "Windows project 2" },
    { id: 9, category: "decks", src: "/images/portfolio-decks-1.png", alt: "Decks project 1" },
    { id: 10, category: "decks", src: "/images/portfolio-decks-1.png", alt: "Decks project 2" },
  ];

  return (
    <Layout>
      <div className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-5xl font-black mb-6">Our Work</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Browse our portfolio of completed projects for top builders across the Carolinas. 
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

          {categories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {projects
                  .filter((p) => cat.id === "all" || p.category === cat.id)
                  .map((project) => (
                    <div 
                      key={project.id} 
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 cursor-pointer shadow-sm hover:shadow-xl transition-all"
                      onClick={() => setSelectedImage(project.src)}
                    >
                      <img 
                        src={project.src} 
                        alt={project.alt} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#253252]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ZoomIn className="text-white w-10 h-10 transform scale-50 group-hover:scale-100 transition-transform duration-300" />
                      </div>
                    </div>
                  ))}
              </div>
            </TabsContent>
          ))}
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
