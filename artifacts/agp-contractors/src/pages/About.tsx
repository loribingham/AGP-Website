import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import { Shield, Target, Users, HeartHandshake, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function About() {
  useMeta({
    title: "About AGP Contractors | Exterior Construction Partner Greenville SC",
    description: "Founded to solve the biggest pain points in builder-trade relationships, AGP Contractors delivers comprehensive exterior packages — roofing, siding, decks, gutters & windows — across the Carolinas.",
    canonical: "/about",
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/about-hero.jpg"
            alt="AGP Contractors Team"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#253252]/60 mix-blend-multiply" />
        </div>
        <div className="container mx-auto px-4 pt-16 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 drop-shadow-lg">Our Story</h1>
          <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="prose prose-lg md:prose-xl mx-auto text-muted-foreground">
            <p className="text-2xl text-[#253252] font-medium leading-relaxed mb-8 border-l-4 border-primary pl-6">
              AGP Contractors is a premier exterior construction partner serving high-end production, semi-custom, and custom home builders across the Carolinas.
            </p>
            <p className="mb-6">
              Founded on the belief that builder-trade relationships should be partnerships, not just transactions, we built our company to solve the biggest headaches in residential construction: communication gaps, scheduling delays, and inconsistent quality across multiple trades.
            </p>
            <p>
              By offering comprehensive exterior packages—including roofing, siding, decking, and windows—we provide our builder partners with a single, accountable point of contact for the entire exterior envelope. This streamlined approach saves superintendents hours of coordination time, prevents phase-to-phase delays, and ensures a consistently high standard of craftsmanship on every home.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section (Repeated as requested) */}
      <section className="py-24 bg-gray-50 border-y border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#253252] mb-4">Our Core Values</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard 
              icon={Users}
              title="People First"
              desc="We succeed together by pursuing a common goal. We respect every role, support one another, and put the team ahead of ourselves."
            />
            <ValueCard 
              icon={Shield}
              title="Take Ownership"
              desc="We take responsibility for our work, actions, and growth. We encourage bold ideas, persistence, and accountability."
            />
            <ValueCard 
              icon={Target}
              title="Exceed Expectations"
              desc="We go beyond the task at hand by delivering consistent quality, thoughtful communication, and professional results."
            />
            <ValueCard 
              icon={HeartHandshake}
              title="Give Back"
              desc="We serve others with our time, talents, and resources - supporting our families, friends, and community to make a lasting impact together."
            />
          </div>
        </div>
      </section>

      {/* Team Placeholder Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#253252] mb-4">Leadership Team</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="border-none shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-24 h-24 bg-[#253252] text-white rounded-full mx-auto flex items-center justify-center text-2xl font-bold mb-6">
                    TM
                  </div>
                  <h3 className="text-xl font-bold text-[#253252] mb-1">Team Member</h3>
                  <p className="text-primary font-medium text-sm uppercase tracking-wider mb-4">Title Position</p>
                  <p className="text-muted-foreground text-sm">
                    Bringing years of expertise in construction management and builder relations to ensure project success.
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Promise CTA */}
      <section className="py-24 bg-primary text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            We show up. We communicate. We deliver.
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Experience the difference of working with a true trade partner. Let's discuss your next development.
          </p>
          <Button asChild size="lg" className="bg-[#253252] hover:bg-[#253252]/80 text-white font-bold h-14 px-10 text-lg shadow-xl">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}

function ValueCard({ icon: Icon, title, desc }: { icon: LucideIcon, title: string, desc: string }) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white text-center h-full">
      <CardContent className="p-8">
        <div className="w-16 h-16 bg-[#253252]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon className="w-8 h-8 text-[#253252]" strokeWidth={2} />
        </div>
        <h3 className="text-xl font-bold text-[#253252] mb-3">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}
