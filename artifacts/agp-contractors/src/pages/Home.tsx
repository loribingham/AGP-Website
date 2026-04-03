import { useMeta } from "@/lib/useMeta";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

export function Home() {
  useMeta({
    title: "New Construction Exterior Contractor | AGP Contractors",
    description: "AGP Contractors is the trusted exterior trade partner for production and custom home builders in Upstate SC and Western NC. Roofing, siding, decks, gutters & windows — one accountable contractor for the complete exterior package.",
    canonical: "/",
  });

  return (
    <Layout>
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/home-hero.jpg" 
            alt="Craftsman home exterior" 
            className="w-full h-full object-cover object-center scale-105"
            style={{ filter: "blur(1.5px)" }}
          />
          <div className="absolute inset-0 bg-[#253252]/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#253252]/60 via-transparent to-[#253252]" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-white text-sm font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-primary inline-block" />
              The One Partner Advantage™
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight drop-shadow-lg">
              Your Exterior <span className="text-white">Solutions</span> Partner
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-10 max-w-3xl leading-relaxed font-medium">
              One contractor. One call. Complete exterior. AGP Contractors handles roofing, siding, decking, gutters, and windows—so builders stop juggling trades and start delivering homes on time.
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
              Trusted by builders for over a decade—comprehensive exterior services designed to keep your builds on schedule and consistently exceed expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <ExpertiseCard 
              image="/images/icon-decking.png"
              title="Custom Decking"
              desc="Scalable decking solutions for master-planned developments and custom builds."
              link="/services/decks"
              delay={0.1}
            />
            <ExpertiseCard 
              image="/images/icon-roofing.png"
              title="Roofing Systems"
              desc="Efficient, high-quality roofing installations tailored for new construction timelines."
              link="/services/roofing"
              delay={0.2}
            />
            <ExpertiseCard 
              image="/images/icon-siding.png"
              title="Premium Siding"
              desc="Expert installation of fiber cement, vinyl, and cedar siding for lasting protection."
              link="/services/siding"
              delay={0.3}
            />
            <ExpertiseCard 
              image="/images/icon-gutters.png"
              title="Gutters"
              desc="Seamless gutter systems that protect your builds from water damage and keep drainage on point."
              link="/services/gutters"
              delay={0.4}
            />
            <ExpertiseCard 
              image="/images/icon-windows.png"
              title="Windows & Doors"
              desc="Volume installation of energy-efficient windows and doors to keep projects moving."
              link="/services/windows"
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* 3. Why Partner With Us */}
      <section className="py-24 bg-[#354878] overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">The One Partner Advantage™</p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Why Builders Choose AGP</h2>
              <div className="w-20 h-1.5 bg-primary mb-8 rounded-full" />
              
              <p className="text-xl text-gray-300 leading-relaxed mb-10">
                Coordinating multiple subcontractors is a logistical headache. Our One Partner Advantage™ — powered by our <span className="text-white font-semibold">ConstructSmart™ lean system</span> — gives you one accountable team for the entire exterior envelope—roofing, siding, gutters, windows, and decks—under a single contract and single point of contact.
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
                    <p className="text-gray-400">Our ConstructSmart™ lean system drives every exterior phase — documented workflows, scheduled touchpoints, and repeatable processes that keep our scope on time and out of your way.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Single Accountability</h3>
                    <p className="text-gray-400">No finger-pointing between trades. One contract, one team, one standard of quality across every phase of the exterior.</p>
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
                  src="/images/home-why-us-v2.png" 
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
            <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-3">The One Partner Advantage™</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-sm">
              Ready to Simplify Your Exterior Trades?
            </h2>
            <p className="text-xl text-white/90 mb-10 font-medium">
              One call connects you to a complete exterior team. Let's talk about your upcoming builds and put the One Partner Advantage™ to work for you.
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

function ExpertiseCard({ image, title, desc, link, delay }: { image: string, title: string, desc: string, link: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="h-full border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white overflow-hidden group">
        <div className="aspect-[4/3] overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-[#253252] mb-2">{title}</h3>
          <p className="text-muted-foreground mb-4 line-clamp-2 leading-relaxed text-sm">
            {desc}
          </p>
          <Link href={link} className="inline-flex items-center text-primary font-bold hover:text-[#253252] transition-colors group/link text-sm">
            Learn more <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}

