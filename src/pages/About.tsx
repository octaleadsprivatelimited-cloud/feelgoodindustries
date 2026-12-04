import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg?format=webp";
import lifestyleDining from "@/assets/lifestyle-dining.jpg?format=webp";
import heroImg from "@/assets/hero-main.jpg?format=webp";
import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  return (
    <Layout>
      <SEOHead
        title="About Us | Feel Good Industries"
        description="Learn about Feel Good Industries — Nordic-inspired design, Indian craftsmanship, and sustainable furniture since 2014. Our vision, mission, and values."
        keywords="about Feel Good Industries, furniture company India, sustainable furniture, Nordic design, Bengaluru furniture manufacturer"
        canonical="https://feelgoodindustries.in/about"
      />
      {/* Hero */}
      <section className="relative min-h-[340px] md:min-h-[420px] flex items-end overflow-hidden">
        <img src={heroImg} alt="About Feel Good Industries" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/45 to-foreground/15" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 pb-8 md:pb-12">
          <div className="max-w-2xl bg-background/95 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-border shadow-2xl">
            <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
              About Feel Good Industries
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-foreground uppercase leading-tight mb-2">
              5+ Years of Modular Craftsmanship
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              600+ successfully delivered commercial projects across office spaces, colleges, retail, hospitality, and F&amp;B — manufactured in Peenya, Bengaluru.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
                  Who We Are
                </span>
                <h2 className="section-title text-left mb-3">Integrated Interior &amp; Furniture Manufacturing</h2>
              </div>
              <p className="text-base text-foreground font-semibold leading-relaxed">
                We are a 5+ year modular furniture manufacturing industry with a track record of 600+ successfully delivered commercial projects across office spaces, colleges, retail, hospitality, F&amp;B, and more.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Founded by <strong className="text-foreground">Kiran</strong> in Bengaluru, we offer integrated interior solutions — from manufacturing of modular furniture, lab furniture, chairs &amp; lounge furniture, smart desks, storages &amp; pedestals, and accessories, to execution of turnkey interior works.
              </p>
              <div className="pt-2">
                <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">Our Scope of Work</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    "Manufacturing of Modular Furniture",
                    "Execution of Interior Works",
                    "Supply & Installation of Flooring",
                    "Demountable Partitions",
                    "Dedicated After-Sale Services",
                  ].map((scope) => (
                    <div key={scope} className="px-3.5 py-2.5 rounded-xl bg-secondary border border-border text-xs font-semibold text-foreground flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                      {scope}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl aspect-[4/4]">
                <img src={craftsmanshipImg} alt="Our craftsmanship" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-md rounded-xl p-4 border border-border shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">Manufacturing Hub</p>
                  <p className="text-sm font-heading font-bold text-foreground">Doddanna Industrial Estate, Peenya 2nd Stage</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ScrollReveal direction="left" className="lg:col-span-4 lg:sticky lg:top-24">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                Our Purpose
              </span>
              <h2 className="section-title text-left mb-3">What Drives Us Forward</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every workspace and home we furnish is guided by our commitment to precision manufacturing, sustainable materials, and lasting comfort.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-8 space-y-4">
              {[
                {
                  icon: Eye,
                  title: "Our Vision",
                  text: "To become a globally recognized furniture brand representing the perfect harmony between Nordic design and Indian craftsmanship.",
                },
                {
                  icon: Target,
                  title: "Our Mission",
                  text: "To design and deliver timeless, sustainable furniture that enhances everyday living — making premium design accessible to all.",
                },
                {
                  icon: Heart,
                  title: "Our Values",
                  text: "Sustainability, integrity, and excellence. Every decision we make puts quality and environmental responsibility first.",
                },
              ].map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 90}>
                  <div className="flex items-start gap-5 bg-background rounded-2xl p-6 border border-border border-l-4 border-l-accent shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon size={22} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading font-extrabold text-foreground uppercase text-base mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Banner */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden border border-border shadow-xl grid grid-cols-1 lg:grid-cols-12 bg-background">
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto">
                <img src={lifestyleDining} alt="Our showroom" className="w-full h-full object-cover" />
              </div>
              <div className="lg:col-span-6 p-7 md:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4 self-start">
                  Experience In Person
                </span>
                <h2 className="text-2xl md:text-4xl font-heading font-black text-foreground uppercase mb-3 leading-tight">
                  Visit Our Showroom
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                  Experience our modular furniture, ergonomic seating, and material finishes in person at our Bengaluru facility.
                </p>
                <div className="space-y-1.5 text-xs text-muted-foreground mb-6 pb-6 border-b border-border">
                  <p><strong className="text-foreground">Address:</strong> Doddanna Industrial Estate, Peenya 2nd Stage, Bengaluru – 560091</p>
                  <p><strong className="text-foreground">Hours:</strong> Mon – Sat: 10:00 AM – 7:00 PM</p>
                </div>
                <a href="/contact" className="btn-primary self-start">
                  Find Us <span className="ml-1">→</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding bg-background border-t border-border">
        <div className="container-wide max-w-5xl">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-center">
              <div className="md:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-border shadow-lg aspect-[16/10] md:aspect-[4/3]">
                  <img
                    src="/projects/slide11_1.jpg"
                    alt="Feel Good Industries manufacturing and commercial project"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-7 space-y-2.5 text-center md:text-left">
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest">
                  Leadership
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground uppercase">Kiran</h2>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Founder &amp; Managing Director
                </p>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed pt-1">
                  With a deep appreciation for functional design and precision manufacturing, Kiran founded Feel Good Industries in Bengaluru to deliver integrated modular furniture and turnkey commercial interiors across India.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default About;
