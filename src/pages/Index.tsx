import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-living-room.jpg";
import diningImg from "@/assets/collection-dining.jpg";
import bedroomImg from "@/assets/collection-bedroom.jpg";
import officeImg from "@/assets/collection-office.jpg";
import livingImg from "@/assets/collection-living.jpg";
import { ArrowRight, Leaf, Shield, Gem } from "lucide-react";

const collections = [
  { name: "Living Room", image: livingImg, slug: "Living Room" },
  { name: "Bedroom", image: bedroomImg, slug: "Bedroom" },
  { name: "Dining", image: diningImg, slug: "Dining" },
  { name: "Office", image: officeImg, slug: "Office" },
];

const trustPoints = [
  {
    icon: Gem,
    title: "Craftsmanship",
    desc: "Every piece is handcrafted with precision and care by skilled artisans.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "We source responsibly and build furniture that lasts for generations.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    desc: "Rigorous testing ensures every product meets our exacting standards.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Modern Scandinavian living room by Feel Good Industries"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold text-primary-foreground mb-6 animate-fade-up text-balance">
            Furniture That Feels Like Home
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/85 mb-8 animate-fade-up-delay font-body">
            Timeless Scandinavian design, crafted with heart in India.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3.5 text-sm font-semibold tracking-wide rounded-sm hover:opacity-90 transition-opacity animate-fade-up-delay-2"
          >
            Explore Collection <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Collections */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">Collections</p>
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
              Designed for Every Room
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((col) => (
              <Link
                key={col.name}
                to={`/products?category=${encodeURIComponent(col.slug)}`}
                className="group image-reveal rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/5] relative">
                  <img
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/30 transition-colors" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-lg font-display font-semibold text-primary-foreground">{col.name}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground">
              Why Feel Good?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {trustPoints.map((tp) => (
              <div key={tp.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-6">
                  <tp.icon size={24} className="text-accent" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-3">{tp.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{tp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6">
            Let's Create Your Space
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Have a vision for your home? We'd love to hear from you. Reach out and let's bring your ideas to life.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-wide rounded-sm hover:opacity-90 transition-opacity"
          >
            Get In Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
