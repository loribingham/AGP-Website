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
              AGP Contractors is a trusted exterior construction partner with over a decade of experience serving production, semi-custom, and custom home builders in Upstate SC and Western NC.
            </p>
            <p className="mb-6">
              Founded on the belief that builder-trade relationships should be partnerships, not just transactions, we built our company to solve the biggest headaches in residential construction: communication gaps, scheduling delays, and inconsistent quality across multiple trades.
            </p>
            <p className="mb-6">
              By offering comprehensive exterior packages—roofing, siding, decking, gutters, and windows—we give our builder partners what we call the <strong className="text-[#253252]">One Partner Advantage™</strong>: a single, accountable point of contact for the entire exterior envelope, under one contract.
            </p>
            <p className="mb-6">
              This streamlined approach saves superintendents hours of coordination time, eliminates phase-to-phase gaps, and ensures a consistently high standard of craftsmanship on every home—from first nail to final walkthrough.
            </p>
            <p>
              To keep our processes streamlined and repeatable at scale, we developed the <strong className="text-[#253252]">ConstructSmart™ lean system</strong> — an internal framework that standardizes how we plan, communicate, and execute across every trade and every build. From pre-construction scheduling to final quality checks, ConstructSmart™ ensures our teams follow the same proven steps on every project, reducing variability and delivering consistent results for our builder partners.
            </p>
          </div>
        </div>
      </section>

      {/* ConstructSmart Section */}
      <section className="py-20 bg-[#354878]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Our Process</p>
              <h2 className="text-4xl font-extrabold text-white mb-6">The ConstructSmart™ Lean System</h2>
              <div className="w-16 h-1.5 bg-primary mb-8 rounded-full" />
              <p className="text-gray-300 text-lg leading-relaxed">
                ConstructSmart™ is our proprietary lean operating system — a set of standardized workflows, communication protocols, and quality checkpoints built specifically for exterior trade work at scale. Every crew, every project, every phase follows the same proven process.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { label: "Pre-Construction Planning", desc: "Detailed scope review, material staging, and schedule alignment before crews ever set foot on site." },
                { label: "Scheduled Communication", desc: "Automated touchpoints keep superintendents informed at every milestone — no chasing, no guesswork." },
                { label: "Repeatable Workflows", desc: "Standardized installation steps reduce variability and ensure consistent quality across every home." },
                { label: "Quality Checkpoints", desc: "Built-in inspections at each phase catch issues early, before they become costly corrections." },
              ].map(({ label, desc }) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <div className="w-8 h-1 bg-primary rounded-full mb-4" />
                  <h4 className="text-white font-bold mb-2">{label}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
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
      <section className="relative py-28 bg-[#253252] overflow-hidden">
        {/* Decorative angled background accent */}
        <div className="absolute inset-y-0 right-0 w-1/2 bg-primary/5 [clip-path:polygon(10%_0%,100%_0%,100%_100%,0%_100%)] z-0" />
        {/* Giant watermark quote */}
        <span className="absolute -top-8 right-8 text-[22rem] font-serif text-white/[0.03] leading-none select-none pointer-events-none z-0">"</span>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center max-w-6xl mx-auto">

            {/* Left column */}
            <div className="lg:col-span-2 text-center lg:text-left">
              <p className="text-primary font-bold text-xs uppercase tracking-widest mb-4">Builder Testimonial</p>
              <h2 className="text-4xl font-extrabold text-white mb-8 leading-tight">What Builders Say About Us</h2>
              <div className="flex justify-center lg:justify-start gap-1 mb-8">
                {[0,1,2,3,4].map((i) => (
                  <svg key={i} className="w-7 h-7 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="hidden lg:block w-16 h-1.5 bg-primary rounded-full" />
            </div>

            {/* Right column — quote card */}
            <div className="lg:col-span-3">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-10 shadow-2xl">
                <p className="text-xl md:text-2xl text-white leading-relaxed italic mb-10">
                  "I have been working with AGP for years. The quality of craftsmanship they provide is not only exceptional but their attention to detail, quality control and communication exceeds anyone else. Thank you for your hard work."
                </p>
                <div className="flex items-center gap-5 pt-6 border-t border-white/10">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/30">
                    <span className="text-white font-black text-lg tracking-tight">MW</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Michael West</p>
                    <p className="text-primary font-semibold text-sm uppercase tracking-wider">ARHomes</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#253252] mb-4">Meet Our Team</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>

          {/* Leadership sub-label */}
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Leadership</p>

          {/* Top leadership row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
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

          {/* Our Experts sub-label */}
          <p className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Our Experts</p>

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
              photo="/images/team-cristina-sobrenilla.jpg?v=2"
              bio="Cristina supports marketing, lead generation, customer service, and automation-driven workflows with 6+ years of experience. She is known for being resourceful, detail-oriented, and proactive — ensuring every customer interaction reflects AGP's commitment to reliability and satisfaction."
            />
            <TeamCard
              square
              initials="BR"
              name="Bea Rivera"
              title="Assistant Estimator"
              photo="/images/team-bea-rivera.jpg"
              bio="Bea specializes in customer service and high-quality support with multiple years of experience as a Customer Service Representative. As an Assistant Estimator, she takes pride in supporting the team, ensuring accuracy in her work, and helping create a smooth and efficient experience for clients. She is known for being reliable, detail-oriented, and maintaining a positive attitude — always focused on clear communication and a great client experience."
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
