import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function GuttersService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    document.title = "Gutter Installation | AGP Contractors";
  }, []);

  const images = [
    "/images/gutters-1.png",
    "/images/gutters-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#1E2A4A] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Gutter Installation</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Precision gutter work protecting new builds from foundation to fascia.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          
          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Gutter installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#1E2A4A] mb-6">Seamless Water Management</h2>
            <p>
              Proper water management is essential for the long-term integrity of any new home. AGP Contractors provides custom seamless gutter installations that seamlessly integrate with our roofing and siding packages.
            </p>
            <p>
              We fabricate our seamless aluminum gutters directly on the job site to ensure an exact fit for every home. Available in a wide array of colors to match or complement your exterior design choices, our gutters are installed with heavy-duty hidden hangers for maximum durability and a clean aesthetic.
            </p>
            <p>
              By including gutters in your overall exterior package with AGP, you eliminate the need to schedule an additional specialized trade at the end of the project, streamlining your final punch list and closing process.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <h3 className="text-2xl font-bold text-[#1E2A4A] mb-4">Complete your exterior package.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Add seamless gutters to your AGP exterior scope of work.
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
