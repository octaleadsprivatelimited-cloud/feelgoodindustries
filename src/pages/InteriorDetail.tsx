import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { absoluteImageUrl, truncateMeta, SITE } from "@/lib/seo";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ArrowRight, MapPin, Clock, Ruler, IndianRupee, User } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type InteriorProject = Tables<"interior_projects">;

const InteriorDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState<InteriorProject | null>(null);
  const [related, setRelated] = useState<InteriorProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase
        .from("interior_projects")
        .select("*")
        .eq("slug", slug!)
        .eq("status", "active")
        .single();
      setProject(data);

      if (data) {
        const { data: rel } = await supabase
          .from("interior_projects")
          .select("*")
          .eq("status", "active")
          .neq("id", data.id)
          .limit(3);
        setRelated(rel ?? []);
      }
      setLoading(false);
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <SEOHead
          title="Interior Project | Feel Good Industries"
          description="Loading interior design project — residential and commercial spaces by Feel Good Industries."
          keywords="interior design, Feel Good Industries, portfolio"
          canonical={`${SITE}/interiors`}
        />
        <div className="section-padding text-center">
          <p className="text-muted-foreground">Loading project...</p>
        </div>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <SEOHead
          title="Project not found | Feel Good Industries"
          description="This interior project could not be found. Explore our design portfolio."
          noIndex
        />
        <div className="section-padding text-center">
          <h1 className="text-2xl font-heading font-bold mb-4">Project Not Found</h1>
          <Link to="/interiors" className="btn-primary">Back to Interiors</Link>
        </div>
      </Layout>
    );
  }

  const details = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Ruler, label: "Area", value: project.project_area },
    { icon: Clock, label: "Duration", value: project.duration },
    { icon: IndianRupee, label: "Budget", value: project.budget_range },
    { icon: User, label: "Client", value: project.client_name },
  ].filter((d) => d.value);

  const metaDesc = project.description
    ? truncateMeta(project.description)
    : `${project.title} — ${project.service_type} interior design by Feel Good Industries.`;

  return (
    <Layout>
      <SEOHead
        title={`${project.title} | Interiors | Feel Good Industries`}
        description={metaDesc}
        keywords={`${project.title}, ${project.category}, ${project.service_type}, interior design, Feel Good Industries`}
        canonical={`${SITE}/interiors/${project.slug}`}
        ogImage={absoluteImageUrl(project.image_url)}
      />
      {/* Hero */}
      <section className="relative min-h-[400px] md:min-h-[500px] flex items-end overflow-hidden">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 pb-10 md:pb-14">
          <Link to="/interiors" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm mb-4 transition-colors">
            <ArrowLeft size={14} /> Back to Interiors
          </Link>
          <span className="block text-accent text-xs font-bold uppercase tracking-widest mb-2">{project.service_type} • {project.category}</span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase leading-tight">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Project Details */}
      {details.length > 0 && (
        <section className="border-b bg-secondary">
          <div className="container-wide px-4 md:px-8 lg:px-16 py-6">
            <div className="flex flex-wrap gap-6 md:gap-10">
              {details.map((d) => (
                <div key={d.label} className="flex items-center gap-2">
                  <d.icon size={16} className="text-accent" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{d.label}</p>
                    <p className="text-sm font-bold text-foreground">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Description & Content */}
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          {project.description && (
            <ScrollReveal>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">{project.description}</p>
            </ScrollReveal>
          )}

          {/* Before / After */}
          {(project.before_image_url || project.after_image_url) && (
            <ScrollReveal>
              <h2 className="font-heading font-bold text-foreground text-xl mb-4 uppercase">Before & After</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {project.before_image_url && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Before</p>
                    <img src={project.before_image_url} alt="Before" className="w-full rounded-lg object-cover aspect-video" />
                  </div>
                )}
                {project.after_image_url && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">After</p>
                    <img src={project.after_image_url} alt="After" className="w-full rounded-lg object-cover aspect-video" />
                  </div>
                )}
              </div>
            </ScrollReveal>
          )}

          {/* Case Study Content */}
          {project.content && (
            <ScrollReveal>
              <h2 className="font-heading font-bold text-foreground text-xl mb-4 uppercase">The Story</h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
                {project.content}
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide text-center">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground uppercase mb-4">
              Want Something Similar?
            </h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
              Get a free consultation and let us design your dream space.
            </p>
            <Link to="/contact" className="btn-primary">Get Free Consultation <ArrowRight size={16} /></Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="section-padding">
          <div className="container-wide">
            <ScrollReveal>
              <h2 className="section-title">More Projects</h2>
              <div className="section-divider" />
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 80}>
                  <Link to={`/interiors/${p.slug}`} className="product-card block">
                    <div className="aspect-[4/3] bg-muted overflow-hidden">
                      {p.image_url ? (
                        <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <div className="w-full h-full bg-muted" />
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{p.service_type}</p>
                      <h3 className="font-heading font-bold text-foreground text-sm">{p.title}</h3>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default InteriorDetail;
