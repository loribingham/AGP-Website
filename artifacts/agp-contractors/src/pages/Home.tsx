import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowRight, Layers, Home as HomeIcon, AlignJustify, CloudRain, AppWindow, CheckCircle2, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

export function Home() {
  useEffect(() => {
    document.title = "AGP Contractors | Exterior Solutions Partner in Greenville, SC";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Professional exterior construction contractor based in Greenville, SC serving builders with roofing, siding, decking, and windows.");
    }
  }, []);

  return (
    <Layout>
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/home-hero.png" 
            alt="Craftsman home exterior" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#253252]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#253252]/60 via-transparent to-[#253252]" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <p className="text-sm font-bold tracking-widest uppercase text-white mb-6">
              AGP Contractors
            </p>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight drop-shadow-lg">
              Your Exterior <span className="text-primary">Solutions</span> Partner
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-10 max-w-3xl leading-relaxed font-medium">
              Exceptional craftsmanship and proven processes set us apart. We make it easy by handling the complete exterior package—roofing, siding, decking, and more—so you don't have to waste time coordinating multiple subcontractors.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg w-full sm:w-auto shadow-xl shadow-primary/20">
                <Link href="/contact" data-testid="button-hero-cta-1">
                  Request a Bid <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg w-full sm:w-auto border-white text-white hover:bg-white/10 font-bold bg-white/5 backdrop-blur-sm">
                <Link href="/portfolio" data-testid="button-hero-cta-2">
                  View Past Projects
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Our Expertise */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-foreground mb-4">Our Expertise</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive exterior services designed to keep your builds on schedule and consistently exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <ExpertiseCard 
              icon={Layers}
              title="Custom Decking"
              desc="Scalable decking solutions for master-planned developments and custom builds."
              link="/services/decks"
              delay={0.1}
            />
            <ExpertiseCard 
              icon={HomeIcon}
              title="Roofing Systems"
              desc="Efficient, high-quality roofing installations tailored for new construction timelines."
              link="/services/roofing"
              delay={0.2}
            />
            <ExpertiseCard 
              icon={AlignJustify}
              title="Premium Siding"
              desc="Expert installation of fiber cement, vinyl, and cedar siding for lasting protection."
              link="/services/siding"
              delay={0.3}
            />
            <ExpertiseCard 
              icon={CloudRain}
              title="Gutters"
              desc="Seamless gutter systems that protect your builds from water damage and keep drainage on point."
              link="/services/gutters"
              delay={0.4}
            />
            <ExpertiseCard 
              icon={AppWindow}
              title="Windows & Doors"
              desc="Volume installation of energy-efficient windows and doors to keep projects moving."
              link="/services/windows"
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* 3. Why Partner With Us */}
      <section className="py-24 bg-[#253252] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Why Partner With Us</h2>
              <div className="w-20 h-1.5 bg-primary mb-8 rounded-full" />
              
              <p className="text-xl text-gray-300 leading-relaxed mb-10">
                Coordinating multiple subcontractors is a logistical headache. We streamline your builds by handling the entire exterior envelope with one point of contact, ensuring quality and accountability.
              </p>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Proactive Communication</h3>
                    <p className="text-gray-400">We keep your superintendents informed at every stage, eliminating guesswork and preventing delays.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Reliable Scheduling</h3>
                    <p className="text-gray-400">Dedicated project managers to keep your build phases on track from framing to final walkthrough.</p>
                  </div>
                </div>
              </div>
              
              <Button asChild size="lg" className="mt-12 bg-white text-[#253252] hover:bg-gray-100 font-bold px-8">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl z-0" />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src="/images/home-why-us.png" 
                  alt="Craftsmanship in every detail" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                  <p className="text-white font-medium text-lg italic border-l-4 border-primary pl-4">
                    "Craftsmanship in every detail."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. CTA Banner */}
      <section className="py-24 bg-primary text-center">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-sm">
              Looking for a Reliable Exterior Contractor?
            </h2>
            <p className="text-xl text-white/90 mb-10 font-medium">
              Contact us to discuss your upcoming builds and request a competitive bid.
            </p>
            <Button asChild size="lg" className="bg-[#253252] hover:bg-[#253252]/80 text-white font-bold h-14 px-10 text-lg shadow-xl">
              <Link href="/contact" data-testid="button-bottom-cta">
                Request a Bid
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

function ExpertiseCard({ icon: Icon, title, desc, link, delay }: { icon: LucideIcon, title: string, desc: string, link: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="h-full border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/50 backdrop-blur-sm group">
        <CardContent className="p-8">
          <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors border border-gray-100 group-hover:border-primary/20">
            <Icon className="w-7 h-7 text-primary" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-bold text-[#253252] mb-3">{title}</h3>
          <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
            {desc}
          </p>
          <Link href={link} className="inline-flex items-center text-primary font-bold hover:text-[#253252] transition-colors group/link">
            Learn more <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}

