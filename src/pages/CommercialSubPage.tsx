import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { truncateMeta, SITE } from "@/lib/seo";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { commercialCategories } from "@/data/commercial";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, ArrowLeft, CheckCircle2, MapPin, Ruler } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type InteriorProject = Tables<"interior_projects">;

const CommercialSubPage = () => {
  const { category } = useParams();
  const cat = commercialCategories.find((c) => c.slug === category);
  const [projects, setProjects] = useState<InteriorProject[]>([]);

  useEffect(() => {
    if (!cat) return;
    const load = async () => {
      const { data } = await supabase
        .from("interior_projects")
        .select("*")
        .eq("status", "active")
        .eq("category", "Commercial")
        .order("sort_order", { ascending: true })
        .limit(6);
      setProjects(data ?? []);
    };
    load();
  }, [cat]);

  if (!cat) {
    return (
      <Layout>
        <SEOHead
          title="Category not found | Feel Good Industries"
          description="This commercial category could not be found. Explore workstations, chairs, partitions, and ergonomic products."
          noIndex
        />
        <div className="section-padding text-center">
          <h1 className="text-2xl font-heading font-bold mb-4">Category Not Found</h1>
          <Link to="/commercial" className="btn-primary">Back to Commercial Interiors</Link>
        </div>
      </Layout>
    );
  }

  const otherCategories = commercialCategories.filter((c) => c.slug !== category);
  const metaDesc = truncateMeta(cat.description);

  return (
    <Layout>
      <SEOHead
        title={`${cat.name} | Commercial Interiors | Feel Good Industries`}
        description={metaDesc}
        keywords={`${cat.name}, commercial interiors, office furniture, workspaces, Feel Good Industries`}
        canonical={`${SITE}/commercial/${cat.slug}`}
      />
      {/* Hero */}
      <section className="relative min-h-[400px] md:min-h-[500px] flex items-end overflow-hidden">
        <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/10" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 pb-10 md:pb-14">
          <Link to="/commercial" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm mb-4 transition-colors">
            <ArrowLeft size={14} /> Commercial Interiors
          </Link>
          <span className="block text-accent text-xs font-bold uppercase tracking-widest mb-2">{cat.tagline}</span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase leading-tight">
            {cat.name}
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <ScrollReveal>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">{cat.description}</p>
          </ScrollReveal>

          <ScrollReveal>
            <h2 className="font-heading font-bold text-foreground text-xl uppercase mb-6">Key Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
              {cat.features.map((f) => (
                <div key={f} className="flex items-start gap-3 p-4 bg-secondary rounded-lg border border-border">
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {cat.slug === "chairs" && (
            <ScrollReveal>
              <div className="mb-12 space-y-6">
                <h2 className="font-heading font-bold text-foreground text-xl uppercase">Seating Collection</h2>
                <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                  {[
                    {
                      title: "Executive Chairs",
                      desc: "Infinity CX, Solace CX, Elite CX, Comfi HB, Ease HB",
                      image: cat.image,
                    },
                    {
                      title: "Task Chairs",
                      desc: "Y Mesh, Solace CX, ESD Lab MB, Relax MB, T Mesh, Ease HB, Comfi MB, One MB",
                      image: cat.image,
                    },
                    {
                      title: "Visitor Chairs",
                      desc: "Four leg and Cantilever base options",
                      image: cat.image,
                    },
                    {
                      title: "Cafe Chairs",
                      desc: "Plastic shell with Powder coat & SS metal legs",
                      image: cat.image,
                    },
                    {
                      title: "High Stools",
                      desc: "Cafe & Task high stools with Foot Ring/rest",
                      image: cat.image,
                    },
                    {
                      title: "Training Chairs",
                      desc: "With/without writing tablet, 'S' Base, Four Leg & folding",
                      image: cat.image,
                    },
                    {
                      title: "Lounge & Waiting Area",
                      desc: "2-seater & 3-seater, powder-coated, optional hand rest & cushions",
                      image: cat.image,
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="group relative aspect-[4/3] rounded-xl overflow-hidden block border border-border shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-transparent" />
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-5 sm:left-5 sm:right-5">
                        <h3 className="text-xs sm:text-base lg:text-lg font-heading font-black text-primary-foreground uppercase mb-1 leading-tight">
                          {item.title}
                        </h3>
                        <p className="hidden sm:block text-primary-foreground/80 text-xs line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          <ScrollReveal>
            <h2 className="font-heading font-bold text-foreground text-xl uppercase mb-6">Our Process</h2>
            <div className="space-y-4 mb-12">
              {cat.process.map((p, i) => (
                <div key={i} className="flex gap-4 p-5 bg-background rounded-lg border border-border">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-sm mb-1">{p.step}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Related Projects */}
      {projects.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="section-title">Related Projects</h2>
              <div className="section-divider" />
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <ScrollReveal key={project.id} delay={i * 80}>
                  <Link to={`/interiors/${project.slug}`} className="product-card block">
                    <div className="aspect-[4/3] bg-muted overflow-hidden">
                      {project.image_url ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full bg-muted" />
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{project.service_type}</p>
                      <h3 className="font-heading font-bold text-foreground text-sm mb-1">{project.title}</h3>
                      <div className="flex flex-wrap gap-3 text-[10px] text-muted-foreground">
                        {project.location && <span className="flex items-center gap-1"><MapPin size={10} /> {project.location}</span>}
                        {project.project_area && <span className="flex items-center gap-1"><Ruler size={10} /> {project.project_area}</span>}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Explore Other Solutions</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherCategories.map((c, i) => (
              <ScrollReveal key={c.slug} delay={i * 80}>
                <Link to={`/commercial/${c.slug}`} className="group block">
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <h3 className="font-heading font-bold text-primary-foreground text-sm uppercase">{c.name}</h3>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground uppercase mb-4">
              Need {cat.name} for Your Office?
            </h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
              Get a free site assessment and customized quote for your requirements.
            </p>
            <Link to="/contact" className="btn-primary">Get Free Quote <ArrowRight size={16} /></Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default CommercialSubPage;
