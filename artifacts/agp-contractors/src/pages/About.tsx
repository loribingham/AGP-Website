import { useMeta } from "@/lib/useMeta";
import { Layout } from "@/components/layout/Layout";
import { Shield, Target, Users, HeartHandshake, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  useMeta({
    title: "About AGP Contractors | Exterior Trade Partner for Home Builders",
    description: "Founded to solve the biggest pain points in builder-trade relationships, AGP Contractors delivers comprehensive exterior packages — roofing, siding, decks, gutters & windows — for production and custom home builders in Upstate SC and Western NC.",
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
              AGP Contractors is a premier exterior construction partner serving high-end production, semi-custom, and custom home builders in Upstate SC and Western NC.
            </p>
            <p className="mb-6">
              Founded on the belief that builder-trade relationships should be partnerships, not just transactions, we built our company to solve the biggest headaches in residential construction: communication gaps, scheduling delays, and inconsistent quality across multiple trades.
            </p>
            <p className="mb-6">
              By offering comprehensive exterior packages—roofing, siding, decking, gutters, and windows—we give our builder partners what we call the <strong className="text-[#253252]">One Partner Advantage</strong>: a single, accountable point of contact for the entire exterior envelope, under one contract.
            </p>
            <p>
              This streamlined approach saves superintendents hours of coordination time, eliminates phase-to-phase gaps, and ensures a consistently high standard of craftsmanship on every home—from first nail to final walkthrough.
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

      {/* Testimonials Section */}
      <section className="py-24 bg-[#354878]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-4">What Builders Say About Us</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-10 md:p-14">
              <span className="absolute top-8 left-10 text-primary text-7xl font-serif leading-none select-none">"</span>
              <p className="text-xl md:text-2xl text-white leading-relaxed italic pt-8">
                I have been working with AGP for years. The quality of craftsmanship they provide is not only exceptional but their attention to detail, quality control and communication exceeds anyone else. Thank you for your hard work.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-1 bg-primary rounded-full" />
                <div>
                  <p className="text-white font-bold text-lg">Michael West</p>
                  <p className="text-primary font-semibold text-sm uppercase tracking-wider">ARHomes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#253252] mb-4">Leadership Team</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>

          {/* Top leadership row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            <TeamCard
              initials="MC"
              name="Mike Cloys"
              title="Owner & Founder"
              photo="/images/team-mike-cloys.jpg"
              bio="With 25+ years in construction and 150+ homes built for a Greenville builder, Mike founded AGP Contractors in 2012 with a focus on siding and a people-first philosophy. He is deeply committed to helping employees and trade partners build the lives they want while delivering exceptional quality on every project."
            />
            <TeamCard
              initials="LB"
              name="Lori Bingham"
              title="Chief Operating Officer"
              photo="/images/team-lori-bingham.jpg"
              bio="With 15+ years in operations across construction, mitigation, and real estate, Lori specializes in organization, processes, and building a strong team culture. She is known for her tenacity and leadership — bringing high-producing teams together and heading them in the same direction."
            />
            <TeamCard
              initials="NB"
              name="Nicholas Brake"
              title="General Manager"
              photo="/images/team-nicholas-brake.jpg"
              bio="A U.S. Army Staff Sergeant veteran with 10+ years in construction, Nick leads day-to-day operations with a people-first approach and a sharp eye for quality. He is known for clear communication, strong personnel management, and ensuring every customer receives exceptional care."
            />
          </div>

          {/* Rest of team */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <TeamCard
              square
              initials="CW"
              name="Chuck Wagner"
              title="Estimator"
              photo="/images/team-chuck-wagner.jpg"
              bio="With 40+ years in the trades — spanning installation, engineering, sales, project management, and senior leadership — Chuck brings unmatched depth to estimating and process development. He is known for attention to detail, strong communication, and a passion for lasting client relationships."
            />
            <TeamCard
              square
              initials="JB"
              name="James Boyes"
              title="Accountant"
              bio="James brings 25+ years across banking, manufacturing, and service industries, with credentials including an MBA, MST, and Enrolled Agent certification. He is known for precision, strong attention to detail, and delivering reliable financials that leadership can confidently act on."
            />
            <TeamCard
              square
              initials="AC"
              name="Austin Cloys"
              title="Project Manager"
              photo="/images/team-austin-cloys.jpg"
              bio="Austin specializes in project coordination and quality control on custom and semi-custom residential builds. He is known for leadership, adaptability, and integrity — taking pride in supporting the team and delivering a great client experience from start to finish."
            />
            <TeamCard
              square
              initials="CS"
              name="Cristina Sobrenilla"
              title="Administrative Assistant"
              photo="/images/team-cristina-sobrenilla.jpg"
              bio="Cristina supports marketing, lead generation, customer service, and automation-driven workflows with 6+ years of experience. She is known for being resourceful, detail-oriented, and proactive — ensuring every customer interaction reflects AGP's commitment to reliability and satisfaction."
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function TeamCard({ initials, name, title, bio, photo, square }: { initials: string; name: string; title: string; bio: string; photo?: string; square?: boolean }) {
  const imgClass = square ? "w-full aspect-square object-cover object-top" : "w-full h-96 object-cover object-top";
  const placeholderClass = square ? "w-full aspect-square bg-[#354878] flex items-center justify-center" : "w-full h-96 bg-[#354878] flex items-center justify-center";
  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow h-full overflow-hidden">
      {/* Photo / placeholder */}
      {photo ? (
        <img
          src={photo}
          alt={name}
          className={imgClass}
        />
      ) : (
        <div className={placeholderClass}>
          <span className="text-4xl font-black text-white/30">{initials}</span>
        </div>
      )}

      {/* Text */}
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-[#253252] mb-0.5">{name}</h3>
        <p className="text-primary font-semibold text-xs uppercase tracking-wider mb-3">{title}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">{bio}</p>
      </CardContent>
    </Card>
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
