import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function SidingService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    document.title = "Premium Siding Solutions | AGP Contractors";
  }, []);

  const images = [
    "/images/siding-1.png",
    "/images/siding-2.png"
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-[#1E2A4A] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Premium Siding Solutions</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Expert installation of fiber cement, vinyl, and cedar siding for lasting protection and superior curb appeal.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          
          {/* Carousel */}
          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Siding installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="mb-16 pb-12 border-b border-gray-100">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-muted-foreground mb-8">Trusted Materials & Partners</h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70">
              <span className="text-xl font-bold text-[#1E2A4A]">James Hardie</span>
              <span className="text-xl font-bold text-[#1E2A4A]">ColorPlus® Technology</span>
              <span className="text-xl font-bold text-[#1E2A4A]">LP SmartSide®</span>
              <span className="text-xl font-bold text-[#1E2A4A]">Vinyl</span>
              <span className="text-xl font-bold text-[#1E2A4A]">Haida Skirl</span>
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#1E2A4A] mb-6">Siding Built for Production & Custom Homes</h2>
            <p>
              As a specialized exterior contractor, AGP Contractors provides comprehensive siding solutions for new construction projects. We understand that siding is one of the most critical phases in the building process, directly impacting dry-in timelines and final aesthetic quality.
            </p>
            <p>
              Our experienced crews are trained in the specific installation requirements of premium materials like James Hardie fiber cement, LP SmartSide, traditional vinyl, and specialty products like Haida Skirl wavy cedar. We strictly adhere to manufacturer specifications to ensure full warranty coverage for your buyers.
            </p>
            <p>
              By partnering with AGP for your siding needs, builders eliminate the friction of scheduling separate crews. Our project managers coordinate seamlessly with your superintendents, keeping the job site clean, safe, and moving forward efficiently.
            </p>
          </div>

          {/* CTA */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <h3 className="text-2xl font-bold text-[#1E2A4A] mb-4">Need a siding bid for your next development?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              We provide detailed, accurate estimates based on your plans and specifications.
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
