import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { products, categories } from "@/data/products";
import heroImg from "@/assets/hero-main.jpg";
import lifestyleDining from "@/assets/lifestyle-dining.jpg";
import lifestyleBedroom from "@/assets/lifestyle-bedroom.jpg";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg";
import { ArrowRight, Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", city: "Mumbai", text: "The quality is absolutely world-class. Our Nordisk sofa has been the centerpiece of our living room for 3 years and still looks brand new.", rating: 5 },
  { name: "Rajesh Kumar", city: "Delhi", text: "Fantastic craftsmanship! The Alma dining table is stunning. Every guest compliments it. Worth every rupee.", rating: 5 },
  { name: "Ananya Patel", city: "Bengaluru", text: "Feel Good Industries transformed our home. The design consultation was exceptional and delivery was on time.", rating: 5 },
];

const Index = () => {
  const featuredProducts = products.filter((p) => p.status === "active").slice(0, 6);

  return (
    <Layout>
      {/* ===== HERO BANNER ===== */}
      <section className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[80vh] flex items-center overflow-hidden bg-secondary">
        <img src={heroImg} alt="Premium furniture collection by Feel Good Industries" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16">
          <div className="max-w-xl">
            <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5 animate-fade-up">
              New Collection 2026
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-primary-foreground uppercase leading-[1.05] mb-5 animate-fade-up">
              Premium Furniture<br />
              <span className="text-accent">Crafted for You</span>
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/80 mb-8 animate-fade-up-delay leading-relaxed max-w-md">
              Handcrafted Scandinavian-inspired furniture designed in India. Experience world-class quality and timeless design.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-2">
              <Link to="/products" className="btn-primary">Explore Collection <ArrowRight size={16} /></Link>
              <Link to="/contact" className="btn-white">Get Free Quote</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SHOP BY CATEGORIES ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Shop By Categories</h2>
            <p className="section-subtitle">Explore our curated collections designed for every room in your home.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 80}>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="px-6 py-3 bg-secondary text-foreground text-sm font-bold uppercase tracking-wider rounded-full border border-border hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all hover-lift"
                >
                  {cat.name}
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Bestsellers</h2>
            <p className="section-subtitle">Handpicked favourites loved by thousands of happy homeowners across India.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <Link to={`/products/${product.id}`} className="product-card">
                  <div className="relative aspect-square bg-muted image-reveal">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                    {product.tag && (
                      <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{product.category}</p>
                    <h3 className="font-heading font-bold text-foreground text-base mb-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-accent mt-3 uppercase tracking-wider">
                      View Details <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-10">
              <Link to="/products" className="btn-outline">View All Products <ArrowRight size={16} /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== LIFESTYLE BANNER ===== */}
      <ScrollReveal direction="none">
        <section className="relative min-h-[400px] md:min-h-[500px] flex items-center overflow-hidden">
          <img src={lifestyleDining} alt="Beautiful dining room" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/75 via-foreground/40 to-transparent" />
          <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16">
            <div className="max-w-lg">
              <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">Dining Collection</span>
              <h2 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase leading-tight mb-4">
                The Art of<br />Gathering
              </h2>
              <p className="text-primary-foreground/75 mb-8 leading-relaxed">
                Solid hardwood tables, sculpted chairs, and ambient lighting — every element designed for memorable meals.
              </p>
              <Link to="/products?category=Dining" className="btn-primary">Shop Dining <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Why Choose Feel Good?</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            <ScrollReveal direction="left">
              <div className="image-reveal rounded-lg overflow-hidden">
                <img src={craftsmanshipImg} alt="Artisan craftsmanship" className="w-full h-full object-cover min-h-[350px]" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex flex-col justify-center p-6 md:p-10 lg:p-14 bg-secondary rounded-lg h-full">
                <div className="space-y-6">
                  {[
                    { title: "Handcrafted by Master Artisans", desc: "Each piece passes through 47 quality checkpoints before earning the Feel Good mark." },
                    { title: "FSC-Certified Sustainable Wood", desc: "100% responsibly sourced materials. Beautiful furniture that respects the planet." },
                    { title: "10-Year Ironclad Warranty", desc: "Built to last generations. We stand behind every product we create." },
                    { title: "White Glove Delivery & Setup", desc: "Professional delivery, assembly, and placement — we handle everything with care." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-foreground text-sm mb-1">{item.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== BEDROOM LIFESTYLE BANNER ===== */}
      <ScrollReveal direction="none">
        <section className="relative min-h-[400px] md:min-h-[500px] flex items-center overflow-hidden">
          <img src={lifestyleBedroom} alt="Serene bedroom" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-foreground/75 via-foreground/40 to-transparent" />
          <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 flex justify-end">
            <div className="max-w-lg text-right">
              <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">Bedroom Collection</span>
              <h2 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase leading-tight mb-4">
                Sleep in<br />Pure Comfort
              </h2>
              <p className="text-primary-foreground/75 mb-8 leading-relaxed">
                Platform beds, nightstands, and dressers — all crafted from natural oak for a sanctuary of calm.
              </p>
              <Link to="/products?category=Bedroom" className="btn-primary">Shop Bedroom <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="bg-background rounded-lg p-6 md:p-8 border border-border h-full">
                  <Quote size={24} className="text-accent/30 mb-4" />
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
                  <div>
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.city}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-primary py-12 md:py-16">
        <div className="container-wide px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Unique Designs" },
              { value: "12+", label: "Years of Craft" },
              { value: "10K+", label: "Happy Homes" },
              { value: "100%", label: "Sustainable" },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="text-center">
                  <p className="text-3xl md:text-4xl font-heading font-black text-accent">{s.value}</p>
                  <p className="text-xs md:text-sm uppercase tracking-widest text-primary-foreground/60 mt-1">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20 text-center">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-black text-primary-foreground uppercase mb-4">
                Ready to Transform Your Space?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
                Whether you're furnishing a new home or refreshing a room, our design consultants are here to help.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-primary">Get Free Consultation <ArrowRight size={16} /></Link>
                <Link to="/gallery" className="btn-white">View Our Work</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
