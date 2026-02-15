import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-main.jpg";
import diningImg from "@/assets/collection-dining.jpg";
import bedroomImg from "@/assets/collection-bedroom.jpg";
import officeImg from "@/assets/collection-office.jpg";
import livingImg from "@/assets/collection-living.jpg";
import lifestyleDining from "@/assets/lifestyle-dining.jpg";
import lifestyleBedroom from "@/assets/lifestyle-bedroom.jpg";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg";
import { ArrowRight, Leaf, Shield, Gem, Star, Truck, Recycle } from "lucide-react";

const collections = [
  { name: "Living Room", image: livingImg, slug: "Living Room", count: "24 pieces" },
  { name: "Bedroom", image: bedroomImg, slug: "Bedroom", count: "18 pieces" },
  { name: "Dining", image: diningImg, slug: "Dining", count: "15 pieces" },
  { name: "Office", image: officeImg, slug: "Office", count: "12 pieces" },
];

const stats = [
  { value: "500+", label: "Unique Designs" },
  { value: "12+", label: "Years of Craft" },
  { value: "10K+", label: "Happy Homes" },
  { value: "100%", label: "Sustainable Wood" },
];

const features = [
  {
    icon: Gem,
    title: "Artisan Craftsmanship",
    desc: "Each piece is meticulously handcrafted by master artisans with decades of woodworking expertise.",
  },
  {
    icon: Leaf,
    title: "Sustainably Sourced",
    desc: "We use only FSC-certified wood and eco-friendly finishes — beautiful furniture that respects the planet.",
  },
  {
    icon: Shield,
    title: "10-Year Warranty",
    desc: "Built to last generations. Every product comes with our ironclad quality guarantee.",
  },
  {
    icon: Truck,
    title: "White Glove Delivery",
    desc: "Professional delivery and setup in your home. We handle everything with care.",
  },
  {
    icon: Star,
    title: "Award-Winning Design",
    desc: "Recognized for excellence in Scandinavian-inspired design adapted for modern Indian homes.",
  },
  {
    icon: Recycle,
    title: "Circular Lifecycle",
    desc: "Trade in your old furniture for credit. We refurbish and rehome, ensuring nothing goes to waste.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className="relative h-screen flex items-end overflow-hidden">
        <img
          src={heroImage}
          alt="Luxurious Scandinavian living room by Feel Good Industries"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
        <div className="relative z-10 w-full container-narrow px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent mb-4 animate-fade-up">
              New Collection 2026
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold text-primary-foreground mb-6 animate-fade-up leading-[0.95]">
              Furniture That
              <br />
              Feels Like Home
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 animate-fade-up-delay font-body max-w-lg leading-relaxed">
              Timeless Scandinavian design, handcrafted with heart in India. Pieces that elevate every moment.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up-delay-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
              >
                Shop Collection <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-primary-foreground/40 text-primary-foreground px-8 py-4 text-sm font-semibold tracking-wide hover:bg-primary-foreground/10 transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-primary">
        <div className="container-narrow px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-primary-foreground/10">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center py-10 md:py-14">
                <p className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm uppercase tracking-widest text-primary-foreground/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COLLECTIONS GRID ===== */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-3">
                Collections
              </p>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
                Designed for
                <br className="hidden md:block" /> Every Room
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors self-start md:self-auto"
            >
              View All Products <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((col) => (
              <Link
                key={col.name}
                to={`/products?category=${encodeURIComponent(col.slug)}`}
                className="group relative"
              >
                <div className="image-reveal aspect-[3/4] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-display font-semibold text-foreground group-hover:text-accent transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{col.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIFESTYLE SPLIT — CRAFTSMANSHIP ===== */}
      <section className="bg-secondary">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="image-reveal overflow-hidden">
            <img
              src={craftsmanshipImg}
              alt="Artisan craftsmanship detail"
              className="w-full h-full object-cover min-h-[400px] lg:min-h-[600px]"
              loading="lazy"
            />
          </div>
          <div className="flex items-center section-padding">
            <div className="max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
                Our Process
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6 leading-tight">
                Where Tradition
                <br />Meets Precision
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every joint, every curve, every finish is the result of generations of woodworking mastery combined with modern design thinking. We don't cut corners — we craft them.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From raw FSC-certified timber to the final hand-rubbed oil finish, each piece passes through 47 quality checkpoints before earning the Feel Good mark.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                Learn About Our Craft <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LIFESTYLE SPLIT — DINING (REVERSED) ===== */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center section-padding order-2 lg:order-1">
            <div className="max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
                Featured Space
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6 leading-tight">
                The Art of
                <br />Gathering
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our dining collection transforms meals into memories. Solid hardwood tables that anchor the room, chairs that invite lingering conversation, and lighting that sets the perfect mood — every element considered.
              </p>
              <Link
                to="/products?category=Dining"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
              >
                Explore Dining <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="image-reveal overflow-hidden order-1 lg:order-2">
            <img
              src={lifestyleDining}
              alt="Elegant dining room setup"
              className="w-full h-full object-cover min-h-[400px] lg:min-h-[600px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ===== WHY FEEL GOOD — 6 FEATURES ===== */}
      <section className="section-padding bg-primary">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-3">
              The Feel Good Difference
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold text-primary-foreground">
              Why Choose Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
            {features.map((f) => (
              <div key={f.title} className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                  <f.icon size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-primary-foreground mb-2 font-body">
                    {f.title}
                  </h3>
                  <p className="text-sm text-primary-foreground/60 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BEDROOM LIFESTYLE BANNER ===== */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <img
          src={lifestyleBedroom}
          alt="Serene bedroom designed by Feel Good Industries"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        <div className="relative z-10 container-narrow px-6 md:px-12 lg:px-20">
          <div className="max-w-lg">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
              Bedroom Collection
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold text-primary-foreground mb-6 leading-tight">
              Sleep in
              <br />Pure Comfort
            </h2>
            <p className="text-primary-foreground/75 mb-8 leading-relaxed">
              Platform beds, nightstands, and dressers — all crafted from natural oak for a sanctuary of calm.
            </p>
            <Link
              to="/products?category=Bedroom"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
            >
              Shop Bedroom <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="bg-secondary rounded-sm px-8 py-16 md:px-16 md:py-24 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-3">
              Let's Talk
            </p>
            <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-6 leading-tight">
              Ready to Transform
              <br />Your Space?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">
              Whether you're furnishing a new home or refreshing a single room, our design consultants are here to guide you every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
              >
                Get In Touch <ArrowRight size={16} />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 border border-border text-foreground px-10 py-4 text-sm font-semibold tracking-wide hover:bg-muted transition-colors"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
