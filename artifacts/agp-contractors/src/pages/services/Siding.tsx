import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

export function SidingService() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  useMeta({
    title: "New Construction Siding Contractor | Hardie Board & Fiber Cement | AGP Contractors",
    description: "Expert siding installation for production and custom home builders in Upstate SC and Western NC — fiber cement (Hardie board), vinyl, Trespa, and CertainTeed. AGP Contractors delivers precision, schedule-consistent installs at any volume.",
    canonical: "/services/siding",
  });

  const images = [
    "/images/portfolio-siding-hardie-landscape.jpg",
    "/images/siding-1.png",
    "/images/siding-2.png"
  ];

  return (
    <Layout>
      <section className="bg-[#354878] text-white py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Premium Siding Solutions</h1>
          <div className="w-20 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
          <p className="text-xl text-gray-300">
            Industry-leading siding materials installed with precision — built for durability, performance, and long-term curb appeal.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">

          <div className="mb-16 overflow-hidden rounded-2xl shadow-xl" ref={emblaRef}>
            <div className="flex">
              {images.map((src, index) => (
                <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-video">
                  <img src={src} alt={`Siding installation ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16 pb-12 border-b border-gray-100">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-muted-foreground mb-8">Trusted Materials & Partners</h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70">
              <span className="text-xl font-bold text-[#253252]">James Hardie</span>
              <span className="text-xl font-bold text-[#253252]">ColorPlus® Technology</span>
              <span className="text-xl font-bold text-[#253252]">LP SmartSide®</span>
              <span className="text-xl font-bold text-[#253252]">Haida Skirl</span>
              <span className="text-xl font-bold text-[#253252]">Trespa</span>
              <span className="text-xl font-bold text-[#253252]">CertainTeed</span>
            </div>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground mb-16">
            <h2 className="text-3xl font-bold text-[#253252] mb-6">Professional Siding Installation</h2>
            <p>
              At AGP Contractors, we provide professional siding installation using industry-leading materials designed for durability, performance, and long-term curb appeal. Our team focuses on precision installation and attention to detail, ensuring each project meets both structural and aesthetic standards.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Trusted Siding Products</h3>
            <p>
              We work with a variety of trusted siding products, including James Hardie fiber cement siding and factory-finished ColorPlus® Technology products that provide consistent color and long-lasting finishes. We also install LP SmartSide®, where AGP Contractors is a Certified Installer, delivering siding systems to manufacturer standards.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Premium & Specialty Materials</h3>
            <p>
              Our team also installs Haida Skirl siding for distinctive architectural designs and Trespa panels for modern exterior applications. To complete the exterior envelope, we use high-quality trim products like MiraTEC composite trim for clean lines and lasting durability, along with siding solutions from CertainTeed.
            </p>

            <p className="mt-6">
              By working with proven materials and established manufacturers, AGP Contractors delivers siding systems that combine appearance, durability, and reliable performance. Our team is committed to consistent craftsmanship and professional installation across every project.
            </p>

            <h3 className="text-2xl font-bold text-[#253252] mt-10 mb-4">Integrated Flashing & Water Management</h3>
            <p>
              By managing the full exterior scope, we eliminate the disconnect between trades. Flashing details are integrated across roofing, siding, windows, and trim—resulting in tighter transitions, better water management, and fewer long-term issues.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
            <h3 className="text-2xl font-bold text-[#253252] mb-4">Siding is just the start.</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Bundle your siding with roofing, gutters, windows, and decks under one contract. One team, one call, one standard of quality across the entire exterior.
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
