import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function WindowsService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useMeta({
    title: "New Construction Window & Door Installation for Home Builders | AGP Contractors",
    description: "Professional window and door installation for production and custom home builders in Upstate SC and Western NC. AGP Contractors installs energy-efficient windows and exterior doors with the precision and reliability builders demand.",
    canonical: "/services/windows",
  });

  const images = [
    "/images/windows-1.png",
    "/images/windows-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Windows & Doors</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Professional window installation that enhances the appearance, efficiency, and performance of the home.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">

          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Window installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Professional Window Installation</h2>
            <p>
              At AGP Contractors, we provide professional window installation designed to enhance the appearance, efficiency, and performance of the home. Our team focuses on precise installation, proper sealing, and careful integration with the exterior envelope to ensure long-term durability and reliable performance.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Precision Installation Standards</h3>
            <p>
              From standard window installations to larger architectural units, our crews work carefully to ensure each window is installed according to manufacturer specifications. Proper flashing, weatherproofing, and finishing details are prioritized to protect the structure and maintain the integrity of the exterior.
            </p>
            <p className="mt-6">
              By managing the full exterior scope, we eliminate the disconnect between trades. Flashing details are integrated across roofing, siding, windows, and trim—resulting in tighter transitions, better water management, and fewer long-term issues.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Appearance, Performance & Long-Term Reliability</h3>
            <p>
              Whether part of a new build or an exterior upgrade, AGP Contractors provides window installations that balance appearance, performance, and long-term reliability. AGP Contractors is committed to delivering window installations that improve both the functionality and overall design of the home.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Windows are just the start.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Combine windows and doors with siding, roofing, gutters, and decks—all under one contract. One team, one call, one standard of quality across the entire exterior.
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
