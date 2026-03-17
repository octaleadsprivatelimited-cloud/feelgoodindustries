import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import heroImg from "@/assets/hero-living-room.jpg?format=webp";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  author: string;
  category: string;
  read_time: string | null;
  published_at: string | null;
  created_at: string;
}

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;
      const { data } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();
      setPost(data);
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  };

  if (loading) {
    return (
      <Layout>
        <section className="section-padding text-center py-32">
          <p className="text-muted-foreground">Loading article...</p>
        </section>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <section className="section-padding text-center py-32">
          <h1 className="text-2xl font-heading font-bold text-foreground">Article not found</h1>
          <Link to="/blog" className="text-accent mt-4 inline-block text-sm font-semibold">← Back to Blog</Link>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[300px] md:min-h-[420px] flex items-end overflow-hidden">
        <img src={post.image_url || heroImg} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 pb-10 md:pb-14">
          <Link to="/blog" className="inline-flex items-center gap-1 text-primary-foreground/70 text-xs font-bold uppercase tracking-wider mb-4 hover:text-accent transition-colors">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          <span className="block bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit mb-3">
            {post.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-heading font-black text-primary-foreground uppercase max-w-3xl">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-primary-foreground/70 mt-4">
            <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {formatDate(post.published_at)}</span>
            {post.read_time && <span className="flex items-center gap-1"><Clock size={12} /> {post.read_time}</span>}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-wide max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="prose prose-lg max-w-none text-foreground prose-headings:font-heading prose-headings:text-foreground prose-a:text-accent">
              {post.content.split("\n").map((paragraph, i) => (
                paragraph.trim() ? <p key={i}>{paragraph}</p> : null
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default BlogDetail;
