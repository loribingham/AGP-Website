import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function DecksService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    document.title = "Decks, Railings & Screened Porches | AGP Contractors";
  }, []);

  const images = [
    "/images/decks-1.png",
    "/images/decks-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Decks, Railings & Screened Porches</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Scalable decking solutions for master-planned developments and custom builds.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          
          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Decking installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Exceptional Outdoor Living Spaces</h2>
            <p>
              Outdoor living spaces have become a major selling point for modern homebuyers. AGP Contractors builds high-quality, code-compliant decks, custom railings, and fully finished screened porches that add significant value to your homes.
            </p>
            <p>
              We work with traditional pressure-treated lumber as well as premium composite decking materials like Trex and TimberTech. Our framing techniques ensure robust, long-lasting structures, while our finishing crews deliver clean, visually appealing results. From simple rear entry decks to elaborate multi-level outdoor entertainment areas, we have the capacity and skill to meet your project's demands.
            </p>
            <p>
              Because we also handle roofing and siding, incorporating porches and decks into our scope ensures that critical transition points—such as ledger boards and porch roof tie-ins—are properly flashed and integrated into the home's primary weather barrier.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Elevate your homes' outdoor appeal.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let AGP Contractors build the outdoor spaces your buyers are looking for.
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8">
              <Link href="/contact">
                Request a Bid <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>

        </div>
      </section>
    </Layout>
  );
}
