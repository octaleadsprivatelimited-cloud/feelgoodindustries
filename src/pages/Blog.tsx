import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/hero-living-room.jpg?format=webp";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image_url: string | null;
  author: string;
  category: string;
  read_time: string | null;
  is_featured: boolean | null;
  published_at: string | null;
  created_at: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data } = await supabase
        .from("blog_posts")
        .select("id, title, slug, excerpt, image_url, author, category, read_time, is_featured, published_at, created_at")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      setPosts((data as BlogPost[]) ?? []);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const featured = posts.find((p) => p.is_featured);
  const regular = posts.filter((p) => p !== featured);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <Layout>
      <SEOHead
        title="Blog | Design Tips & Inspiration | Feel Good Industries"
        description="Expert articles on interior design, furniture care, office ergonomics, and creating beautiful living and workspaces — from Feel Good Industries."
        keywords="interior design blog, furniture tips, home decor, office design, Feel Good Industries blog"
        canonical="https://feelgoodindustries.in/blog"
      />
      {/* Hero */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Design inspiration blog" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Our Blog
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase mb-4">
            Design <span className="text-accent">Inspiration</span> & Tips
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Expert advice on interior design, furniture care, and creating beautiful living spaces.
          </p>
        </div>
      </section>

      {loading ? (
        <section className="section-padding">
          <div className="container-wide text-center py-16 text-muted-foreground">Loading posts...</div>
        </section>
      ) : posts.length === 0 ? (
        <section className="section-padding">
          <div className="container-wide text-center py-16">
            <p className="text-muted-foreground text-lg">No blog posts yet. Check back soon!</p>
          </div>
        </section>
      ) : (
        <>
          {/* Featured Post */}
          {featured && (
            <section className="section-padding">
              <div className="container-wide">
                <ScrollReveal>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border bg-background">
                    <div className="image-reveal aspect-[16/10] lg:aspect-auto">
                      <img src={featured.image_url || heroImg} alt={featured.title} className="w-full h-full object-cover min-h-[300px]" />
                    </div>
                    <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center">
                      <span className="inline-block bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-4">
                        {featured.category}
                      </span>
                      <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
                        {featured.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {featured.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
                        <span className="flex items-center gap-1"><User size={12} /> {featured.author}</span>
                        <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(featured.published_at)}</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {featured.read_time}</span>
                      </div>
                      <Link to={`/blog/${featured.slug}`} className="btn-primary w-fit text-xs">
                        Read Article <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          )}

          {/* All Posts */}
          {regular.length > 0 && (
            <section className="section-padding bg-secondary">
              <div className="container-wide">
                <ScrollReveal>
                  <h2 className="section-title">Latest Articles</h2>
                  <div className="section-divider" />
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regular.map((post, i) => (
                    <ScrollReveal key={post.id} delay={i * 80}>
                      <Link to={`/blog/${post.slug}`} className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                        <div className="image-reveal aspect-video">
                          <img src={post.image_url || heroImg} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">{post.category}</span>
                          <h3 className="font-heading font-bold text-foreground text-base mb-2 line-clamp-2">{post.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">{post.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                            <span className="flex items-center gap-1"><Calendar size={10} /> {formatDate(post.published_at)}</span>
                            <span className="flex items-center gap-1"><Clock size={10} /> {post.read_time}</span>
                          </div>
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Newsletter CTA */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 text-center">
              <h2 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground uppercase mb-4">
                Never Miss a Post
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto text-sm">
                Subscribe to our newsletter for weekly design tips, new product launches, and exclusive offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-md text-sm bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/40 border border-primary-foreground/20 focus:outline-none focus:border-accent"
                />
                <button className="btn-primary text-xs whitespace-nowrap">Subscribe</button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
