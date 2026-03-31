import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function WindowsService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    document.title = "Windows & Doors | AGP Contractors";
  }, []);

  const images = [
    "/images/windows-1.png",
    "/images/windows-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#253252] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Windows & Doors</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Volume installation of energy-efficient windows and doors to keep projects moving.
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
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Secure, Efficient Installations</h2>
            <p>
              Windows and exterior doors are critical components of a home's thermal envelope. Improper installation can lead to costly water intrusion and energy inefficiency. AGP Contractors provides expert window and door installation services for new construction builds.
            </p>
            <p>
              Our crews are highly trained in modern flashing and sealing techniques. We ensure every unit is set plumb, level, and square, with comprehensive sill panning and weather barrier integration. Whether you are building production homes with standard vinyl units or custom estates with premium wood-clad architectural windows, our team delivers precision at scale.
            </p>
            <p>
              Integrating window and door installation with our siding and roofing services guarantees that all exterior flashing details work together as a cohesive system, dramatically reducing the risk of water damage and warranty calls.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Streamline your envelope construction.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us to discuss integrating windows and doors into your AGP exterior package.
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
