import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function RoofingService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    document.title = "Roofing Systems | AGP Contractors";
  }, []);

  const images = [
    "/images/roofing-1.png",
    "/images/roofing-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Roofing Systems</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Efficient, high-quality roofing installations tailored for new construction timelines.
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
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Reliable Roofing for Home Builders</h2>
            <p>
              A successful build relies on getting the structure dried-in quickly and correctly. AGP Contractors delivers professional roofing installations designed specifically to meet the demanding schedules of new construction without compromising on quality or safety.
            </p>
            <p>
              We install a wide range of roofing systems, including architectural shingles, metal roofing, and specialty materials. Our crews are trained to handle complex rooflines, steep pitches, and custom architectural details with precision.
            </p>
            <p>
              Quality control is built into our process. We ensure proper ventilation, underlayment, flashing, and ice/water shields are installed to code and manufacturer specifications, providing a weather-tight envelope that protects your investment and provides peace of mind for the future homeowner.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Partner with us for your roofing needs.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact our team to review your plans and provide a comprehensive roofing estimate.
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
