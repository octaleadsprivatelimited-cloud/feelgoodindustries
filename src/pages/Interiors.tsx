import { useEffect, useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, MapPin, Clock, Ruler, Home, Building2, Hotel, Store } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type InteriorProject = Tables<"interior_projects">;

const serviceIcons: Record<string, React.ElementType> = {
  "Full Home Interior": Home,
  "Room Makeover": Home,
  "Commercial Interior": Building2,
  "Consultation & Planning": Store,
};

const categories = ["All", "Residential", "Commercial", "Hospitality", "Retail"];
const services = [
  { name: "Full Home Interiors", desc: "End-to-end home design from concept to completion. We handle everything — layout planning, material selection, furniture, lighting, and decor.", icon: Home },
  { name: "Room Makeovers", desc: "Transform any room with a fresh design perspective. Perfect for living rooms, bedrooms, kitchens, and bathrooms.", icon: Home },
  { name: "Commercial Interiors", desc: "Office spaces, co-working areas, and corporate environments designed for productivity and brand identity.", icon: Building2 },
  { name: "Consultation & Planning", desc: "Expert design guidance with detailed floor plans, 3D renders, and material mood boards for your project.", icon: Store },
];

const Interiors = () => {
  const [projects, setProjects] = useState<InteriorProject[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("interior_projects")
        .select("*")
        .eq("status", "active")
        .order("sort_order", { ascending: true });
      setProjects(data ?? []);
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const featured = projects.filter((p) => p.is_featured);

  return (
    <Layout>
      <SEOHead
        title="Interior Design Services | Feel Good Industries"
        description="Residential, commercial, hospitality, and retail interior design from concept to completion. Portfolio, full home interiors, room makeovers, and commercial spaces across India."
        keywords="interior design India, commercial interiors, residential interiors, home interiors, interior design Bengaluru, Feel Good Industries"
        canonical="https://feelgoodindustries.in/interiors"
      />
      {/* Header */}
      <section className="bg-primary py-12 md:py-20">
        <div className="container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">Interior Design Services</span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">
            We Design Spaces<br />That Inspire
          </h1>
          <p className="text-primary-foreground/60 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            From concept to completion — we create stunning interiors for homes, offices, and commercial spaces. 50% of our work is dedicated to transforming spaces through interior design.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link to="/contact" className="btn-primary">Book Free Consultation <ArrowRight size={16} /></Link>
            <a href="#portfolio" className="btn-white">View Portfolio</a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Interior Services</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 100}>
                <div className="bg-secondary rounded-lg p-6 h-full border border-border hover:border-accent/30 transition-colors">
                  <s.icon size={32} className="text-accent mb-4" />
                  <h3 className="font-heading font-bold text-foreground text-sm mb-2">{s.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      {featured.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="section-title">Featured Project</h2>
              <div className="section-divider" />
            </ScrollReveal>
            {featured.slice(0, 1).map((p) => (
              <ScrollReveal key={p.id}>
                <Link to={`/interiors/${p.slug}`} className="block group">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-xl overflow-hidden border border-border bg-background">
                    <div className="aspect-video lg:aspect-auto relative overflow-hidden">
                      {p.image_url && <img src={p.image_url} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                    </div>
                    <div className="p-6 lg:p-10 flex flex-col justify-center">
                      <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2">{p.service_type}</span>
                      <h3 className="font-heading font-bold text-foreground text-xl md:text-2xl mb-3">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-6">
                        {p.location && <span className="flex items-center gap-1"><MapPin size={12} /> {p.location}</span>}
                        {p.project_area && <span className="flex items-center gap-1"><Ruler size={12} /> {p.project_area}</span>}
                        {p.duration && <span className="flex items-center gap-1"><Clock size={12} /> {p.duration}</span>}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-wider">
                        View Case Study <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* Portfolio Gallery */}
      <section id="portfolio" className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Portfolio</h2>
            <div className="section-divider" />
          </ScrollReveal>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => cat === "All" ? setSearchParams({}) : setSearchParams({ category: cat })}
                className={`flex-shrink-0 px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all ${
                  activeCategory === cat
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-accent/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => {
              const Icon = serviceIcons[project.service_type] || Home;
              return (
                <ScrollReveal key={project.id} delay={i * 80}>
                  <Link to={`/interiors/${project.slug}`} className="product-card block">
                    <div className="relative aspect-[4/3] bg-muted image-reveal overflow-hidden">
                      {project.image_url ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Icon size={48} className="text-muted-foreground/30" />
                        </div>
                      )}
                      {project.is_featured && (
                        <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={12} className="text-accent" />
                        <p className="text-[10px] font-bold uppercase tracking-widest text-accent">{project.service_type}</p>
                      </div>
                      <h3 className="font-heading font-bold text-foreground text-sm mb-1">{project.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{project.description}</p>
                      <div className="flex flex-wrap gap-3 text-[10px] text-muted-foreground mb-3">
                        {project.location && <span className="flex items-center gap-1"><MapPin size={10} /> {project.location}</span>}
                        {project.project_area && <span className="flex items-center gap-1"><Ruler size={10} /> {project.project_area}</span>}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-wider">
                        View Details <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">No projects found in this category.</p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 text-center">
              <h2 className="text-2xl md:text-4xl font-heading font-black text-primary-foreground uppercase mb-4">
                Have a Space to Transform?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
                Get a free design consultation with our interior experts. We'll bring your vision to life.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-primary">Get Free Consultation <ArrowRight size={16} /></Link>
                <Link to="/products" className="btn-white">Browse Furniture</Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Interiors;
