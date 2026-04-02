import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function RoofingService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useMeta({
    title: "New Construction Roofing Contractor for Home Builders | AGP Contractors",
    description: "Professional new construction roofing installation for production and custom home builders in Upstate SC and Western NC. AGP Contractors installs asphalt shingle and architectural roofing systems with the speed and consistency high-volume builders demand.",
    canonical: "/services/roofing",
  });

  const images = [
    "/images/roofing-1.png",
    "/images/roofing-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Roofing Systems</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Professional roofing installation built for durability, proper system performance, and long-term protection.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">

          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Roofing installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Professional Roofing Installation</h2>
            <p>
              At AGP Contractors, we provide professional roofing installation designed to deliver durability, proper system performance, and long-term protection for the home. Because the roof is one of the most critical components of the exterior envelope, our team focuses on high-quality materials, proven installation practices, and careful attention to detail on every project.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Roofing Systems We Install</h3>
            <p>
              We install a wide range of roofing systems to accommodate different architectural styles, budgets, and performance needs. Our team works with trusted manufacturers including CertainTeed, GAF, IKO, Tamko, DaVinci Roofscapes, Brava Roof Tile, and Versico, allowing us to deliver roofing solutions that meet both residential and specialty project requirements.
            </p>
            <p>
              Our installation capabilities include asphalt shingle, synthetic slate, TPO, and EPDM roofing systems. Traditional asphalt shingle roofs remain one of the most popular options due to their reliability and cost efficiency, while premium synthetic slate systems provide the distinctive look of natural slate with reduced weight and improved durability. For low-slope and commercial-style roof sections, we install advanced membrane systems such as TPO and EPDM, which are designed for long-term waterproofing performance and energy efficiency.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Premium Composite & Synthetic Slate</h3>
            <p>
              For clients seeking a high-end slate appearance without the weight and maintenance concerns of natural stone, we install composite roofing systems from manufacturers such as Brava Roof Tile and DaVinci Roofscapes. These advanced synthetic slate products are engineered to replicate the texture and beauty of natural slate while offering excellent resistance to weather, impact, and color fading.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Full System Integration</h3>
            <p>
              Each roofing installation is completed with a focus on proper ventilation, flashing, and full system integration to ensure the entire roofing assembly performs as intended. From new construction projects to full roof replacements, AGP Contractors delivers roofing solutions designed to protect the structure while enhancing the overall appearance of the home.
            </p>
            <p className="mt-6">
              By managing the full exterior scope, we eliminate the disconnect between trades. Flashing details are integrated across roofing, siding, windows, and trim—resulting in tighter transitions, better water management, and fewer long-term issues.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Roofing is just the start.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Pair roofing with siding, gutters, windows, and decks—all under one contract with AGP Contractors. One team, one call, one standard of quality across the entire exterior.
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
