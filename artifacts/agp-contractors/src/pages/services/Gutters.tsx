import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function GuttersService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useMeta({
    title: "Seamless Gutter Installation for New Construction | AGP Contractors",
    description: "Seamless gutter installation for production and custom home builders in Upstate SC and Western NC. AGP Contractors protects new homes with clean, properly pitched gutter systems — delivered on your build schedule.",
    canonical: "/services/gutters",
  });

  const images = [
    "/images/portfolio-gutters-1.jpg",
    "/images/gutters-1.png",
    "/images/gutters-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Gutter Installation</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Professional gutter systems that protect your home from water damage while maintaining a clean, finished look along the roofline.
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
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Professional Gutter Installation</h2>
            <p>
              At AGP Contractors, we provide professional gutter installation designed to protect each home from water damage while maintaining a clean, finished look along the roofline. A properly installed gutter system directs rainwater safely away from the roof, siding, foundation, and landscaping. Our team installs high-quality gutter systems that are built to handle heavy rainfall and perform reliably season after season.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Precision Planning & Installation</h3>
            <p>
              We take the time to measure and plan each installation carefully so the gutters are pitched correctly and securely mounted. This ensures water flows efficiently through the system and away from the home, reducing the risk of pooling water, soil erosion, or moisture problems around the foundation. Clean lines, tight seams, and properly placed downspouts are all part of the attention to detail brought to every project.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Durable Materials & Modern Solutions</h3>
            <p>
              AGP Contractors works with durable materials and modern gutter solutions that blend well with the style of the home. Whether gutters are being installed on a new build or replacing an aging system, the goal is to provide a long-lasting installation that improves both the protection and appearance of the property. With dependable workmanship and quality materials, the result is a gutter system built to handle the elements and perform reliably over time.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Gutters are just the start.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Add gutters to your roofing, siding, windows, and decks—all under one contract. One team, one call, one standard of quality across the entire exterior.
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
