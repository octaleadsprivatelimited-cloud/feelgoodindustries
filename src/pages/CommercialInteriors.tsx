import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { commercialCategories } from "@/data/commercial";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import heroImg from "@/assets/commercial-workstations.jpg?format=webp";

const CommercialInteriors = () => {
  return (
    <Layout>
      <SEOHead
        title="Commercial Interiors | Feel Good Industries"
        description="Workstations, ergonomic chairs, demountable partitions, and office interior solutions for modern business environments by Feel Good Industries."
        keywords="commercial interiors, workstations, office chairs, demountable partitions, ergonomic products, Feel Good Industries"
        canonical="https://feelgoodindustries.in/commercial"
      />
      {/* Header */}
      <section className="relative min-h-[350px] md:min-h-[420px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Commercial interiors" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">
            <Building2 size={14} className="inline mr-2" />
            Commercial Interiors
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">
            Workspaces That<br />
            <span className="text-accent">Drive Performance</span>
          </h1>
          <p className="text-primary-foreground/70 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            From workstations to ergonomic solutions — we design and furnish high-performance commercial spaces that inspire productivity and well-being.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Get a Quote <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Commercial Solutions</h2>
            <p className="section-subtitle">Explore our range of commercial interior products and services.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {commercialCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 80}>
                <Link
                  to={`/commercial/${cat.slug}`}
                  className="group bg-background rounded-xl overflow-hidden border border-border shadow-sm hover:border-accent hover:shadow-md transition-all flex flex-col h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="hidden sm:inline-block text-accent text-[10px] font-bold uppercase tracking-widest mb-1">
                        {cat.tagline}
                      </span>
                      <h3 className="font-heading font-extrabold text-foreground text-[11px] sm:text-base uppercase mb-1 leading-tight group-hover:text-accent transition-colors">
                        {cat.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                        {cat.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-accent uppercase tracking-wider mt-1">
                      Explore <ArrowRight size={12} />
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
            <h2 className="section-title">Why Businesses Choose Us</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Pan-India Delivery & Installation", desc: "We serve offices across India with professional installation teams in every major city." },
              { title: "Bulk & Corporate Pricing", desc: "Competitive pricing for volume orders with dedicated account management." },
              { title: "Customization & Branding", desc: "Custom colors, finishes, and branding options to match your corporate identity." },
              { title: "BIFMA & ISO Certified", desc: "All products meet international quality and safety standards." },
              { title: "5-Year Commercial Warranty", desc: "Heavy-duty warranty covering manufacturing defects and material failures." },
              { title: "After-Sales Support", desc: "Dedicated support for replacements, repairs, and reconfiguration needs." },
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
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 text-center">
              <h2 className="text-2xl md:text-4xl font-heading font-black text-primary-foreground uppercase mb-4">
                Furnishing Your Office?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
                Get a free site assessment and customized quote for your commercial space.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-primary">Get Free Quote <ArrowRight size={16} /></Link>
                <Link to="/residential" className="btn-white">Residential Interiors</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default CommercialInteriors;
