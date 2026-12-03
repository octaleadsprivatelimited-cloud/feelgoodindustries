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
      <section className="relative min-h-[350px] md:min-h-[450px] flex items-center overflow-hidden">
        <img src={heroImg} alt="About Feel Good Industries" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground uppercase animate-fade-up">
            Our Story
          </h1>
          <p className="text-primary-foreground/70 mt-3 text-base md:text-lg animate-fade-up-delay">Crafting comfort since 2014</p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <ScrollReveal>
            <h2 className="section-title">Who We Are</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <ScrollReveal direction="left">
              <div className="image-reveal rounded-lg overflow-hidden">
                <img src={craftsmanshipImg} alt="Our craftsmanship" className="w-full h-full object-cover min-h-[300px]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p className="text-base text-foreground font-semibold">
                  We are a 5+ year modular furniture manufacturing industry with a track record of 600+ successfully delivered commercial projects across office spaces, colleges, retail, hospitality, F&amp;B, and more.
                </p>
                <p>
                  Founded by <strong className="text-foreground">Kiran</strong> in Bengaluru, we offer integrated interior solutions — from manufacturing of modular furniture, lab furniture, chairs &amp; lounge furniture, smart desks, storages &amp; pedestals, and accessories, to execution of turnkey interior works.
                </p>
                <p>
                  Our scope of work includes supply &amp; installation of flooring, demountable partitions, and dedicated after-sale services for all products we supply.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container-wide max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Eye, title: "Our Vision", text: "To become a globally recognized furniture brand representing the perfect harmony between Nordic design and Indian craftsmanship." },
              { icon: Target, title: "Our Mission", text: "To design and deliver timeless, sustainable furniture that enhances everyday living — making premium design accessible to all." },
              { icon: Heart, title: "Our Values", text: "Sustainability, integrity, and excellence. Every decision we make puts quality and environmental responsibility first." },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 120}>
                <div className="bg-background rounded-lg p-6 md:p-8 border border-border text-center h-full">
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon size={24} className="text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground uppercase text-base mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Banner */}
      <ScrollReveal direction="none">
        <section className="relative min-h-[350px] flex items-center overflow-hidden">
          <img src={lifestyleDining} alt="Our showroom" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/50" />
          <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
            <h2 className="text-2xl md:text-4xl font-heading font-black text-primary-foreground uppercase mb-4">Visit Our Showroom</h2>
            <p className="text-primary-foreground/75 max-w-lg mx-auto mb-6">
              Experience our furniture in person. Touch the textures, feel the quality, and get inspired by our curated room setups.
            </p>
            <a href="/contact" className="btn-primary">Find Us <span className="ml-1">→</span></a>
          </div>
        </section>
      </ScrollReveal>

      {/* Founder */}
      <section className="section-padding">
        <div className="container-wide max-w-3xl text-center">
          <ScrollReveal>
            <span className="text-accent text-xs font-bold uppercase tracking-widest">Founder</span>
            <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground uppercase mt-2 mb-4">Kiran</h2>
            <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
              With a deep appreciation for minimalist design and a commitment to sustainable practices, Kiran founded Feel Good Industries to bridge the gap between world-class design and Indian artisanship. His vision drives every collection we create.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default About;
