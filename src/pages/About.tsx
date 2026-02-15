import Layout from "@/components/Layout";
import heroImage from "@/assets/collection-living.jpg";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-end overflow-hidden">
        <img src={heroImage} alt="Feel Good Industries showroom" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative z-10 container-narrow px-6 md:px-12 lg:px-20 pb-12">
          <h1 className="text-4xl md:text-5xl font-display font-semibold text-primary-foreground animate-fade-up">
            Our Story
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-narrow max-w-3xl">
          <div className="space-y-8 text-muted-foreground leading-relaxed">
            <p className="text-lg text-foreground font-medium">
              Feel Good Industries was born from a simple belief: that beautifully designed furniture should be accessible, sustainable, and built to last.
            </p>
            <p>
              Founded by <strong className="text-foreground">Kiran</strong> in Bengaluru, our journey began with a passion for Scandinavian design and Indian craftsmanship. We saw an opportunity to blend the minimalist elegance of Nordic aesthetics with the rich artisanal traditions of India.
            </p>
            <p>
              Every piece in our collection is thoughtfully designed, responsibly sourced, and carefully crafted. We work with local artisans and sustainable materials to create furniture that doesn't just fill a room — it transforms it.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-display font-semibold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To become a globally recognized furniture brand that represents the perfect harmony between Nordic design philosophy and Indian craftsmanship.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-semibold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To design and deliver timeless, sustainable furniture that enhances everyday living — making premium design accessible to homes around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding">
        <div className="container-narrow max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">Founder</p>
          <h2 className="text-3xl font-display font-semibold text-foreground mb-4">Kiran</h2>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
            With a deep appreciation for minimalist design and a commitment to sustainable practices, Kiran founded Feel Good Industries to bridge the gap between world-class design and Indian artisanship. His vision drives every collection we create.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default About;
