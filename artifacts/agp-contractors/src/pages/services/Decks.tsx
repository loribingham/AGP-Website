import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function DecksService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useMeta({
    title: "Deck Builder for Production Home Builders | Screened Porches & Railings | AGP Contractors",
    description: "Custom deck building, screened porches, and railing installation for production and custom home builders in Upstate SC and Western NC. AGP Contractors delivers outdoor living spaces built to spec, on schedule, at any volume.",
    canonical: "/services/decks",
  });

  const images = [
    "/images/decks-1.jpg",
    "/images/decks-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Decks, Railings & Screened Porches</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Custom outdoor living spaces built with solid workmanship, clean finishing details, and high-quality materials.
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
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Custom Decking & Outdoor Living Spaces</h2>
            <p>
              At AGP Contractors, we install custom decking and screened porch systems that extend usable living space outdoors while complementing the architecture of the home. Our team focuses on solid workmanship, clean finishing details, and high-quality materials to ensure every project is both durable and visually refined.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Composite Decking Systems</h3>
            <p>
              We work with a variety of decking materials to meet different design goals and performance needs. This includes composite decking systems from Trex, known for their durability, low maintenance requirements, and long-lasting color. Composite decking offers the appearance of natural wood while resisting rot, fading, and warping — making it a popular choice for long-term outdoor performance.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Railing Systems</h3>
            <p>
              In addition to decking, we install a range of railing systems designed to enhance both safety and aesthetics. Options include composite, aluminum, cable, and wood railings, allowing each project to match the style and design of the home while providing dependable performance.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Screened Porches</h3>
            <p>
              Our screened porches are built to create comfortable outdoor spaces that provide shade, airflow, and protection from insects. With durable screening systems and thoughtful integration into the home's exterior, screened porches offer a functional and inviting extension of the living space.
            </p>

            <p className="mt-6">
              Whether constructing a new deck, adding a screened porch, or installing modern railing systems, AGP Contractors focuses on craftsmanship, structural integrity, and a finished product that enhances the overall property.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Decks are just the start.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Add decks and porches to your roofing, siding, gutters, and windows—all under one contract. One team, one call, one standard of quality across the entire exterior.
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
