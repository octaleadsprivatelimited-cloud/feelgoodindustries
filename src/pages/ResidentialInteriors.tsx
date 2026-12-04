import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { residentialCategories } from "@/data/residential";
import { ArrowRight, Home, CheckCircle2 } from "lucide-react";
import heroImg from "@/assets/residential-kitchen.jpg?format=webp";

const ResidentialInteriors = () => {
  return (
    <Layout>
      <SEOHead
        title="Residential Interiors | Feel Good Industries"
        description="Transform your home with modular kitchens, wardrobes, beds, premium sofas, and turnkey interior solutions from Feel Good Industries."
        keywords="residential interiors, modular kitchen, wardrobes, bedroom interiors, turnkey home interiors, Feel Good Industries"
        canonical="https://feelgoodindustries.in/residential"
      />
      {/* Header */}
      <section className="relative min-h-[350px] md:min-h-[420px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Residential interiors" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">
            <Home size={14} className="inline mr-2" />
            Residential Interiors
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">
            Transform Your Home<br />
            <span className="text-accent">Inside Out</span>
          </h1>
          <p className="text-primary-foreground/70 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            From modular kitchens to complete turnkey interiors — we design and execute every detail of your dream home with precision and style.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Book Free Consultation <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Residential Services</h2>
            <p className="section-subtitle">Choose a service to explore our work and design process.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {residentialCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 100}>
                <Link
                  to={`/residential/${cat.slug}`}
                  className="product-card block group"
                >
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden image-reveal">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="font-heading font-black text-primary-foreground text-lg uppercase">
                        {cat.name}
                      </h3>
                      <p className="text-primary-foreground/70 text-xs">{cat.tagline}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                      {cat.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-wider">
                      Explore {cat.name} <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Why Choose Us for Your Home?</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Factory-Precision Manufacturing", desc: "Every piece is manufactured in our state-of-the-art factory for flawless quality." },
              { title: "10-Year Warranty", desc: "We stand behind our work with an ironclad warranty on all residential projects." },
              { title: "3D Design Preview", desc: "See your home in 3D before we start building — no surprises, only delight." },
              { title: "On-Time Delivery", desc: "Strict project timelines with milestone tracking and regular updates." },
              { title: "Premium Materials Only", desc: "We use only top-grade hardware, finishes, and materials from trusted brands." },
              { title: "Post-Installation Support", desc: "Dedicated support team for any adjustments or maintenance needs." },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 80}>
                <div className="flex gap-3 p-5 bg-background rounded-lg border border-border">
                  <CheckCircle2 size={20} className="text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden border border-border shadow-xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-background p-7 md:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4 self-start">
                  Residential Consultation
                </span>
                <h2 className="text-2xl md:text-4xl font-heading font-black text-foreground uppercase mb-3 leading-tight">
                  Ready to Design Your Dream Home?
                </h2>
                <p className="text-muted-foreground text-sm md:text-base max-w-xl leading-relaxed">
                  Get a free design consultation. Our experts will visit your home and create a customized plan tailored to your space and budget.
                </p>
              </div>
              <div className="lg:col-span-5 bg-primary text-primary-foreground p-7 md:p-12 flex flex-col justify-center gap-4">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Start Your Project
                </p>
                <p className="text-sm text-primary-foreground/80 leading-relaxed mb-2">
                  Modular kitchens, wardrobes, beds, and turnkey home interiors.
                </p>
                <Link to="/contact" className="btn-primary w-full justify-center">
                  Get Free Consultation <ArrowRight size={16} />
                </Link>
                <Link to="/interiors" className="btn-white w-full justify-center">
                  View All Interiors
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default ResidentialInteriors;
