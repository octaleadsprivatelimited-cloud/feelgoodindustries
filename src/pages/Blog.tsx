import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import heroImg from "@/assets/hero-living-room.jpg";
import lifestyleDining from "@/assets/lifestyle-dining.jpg";
import lifestyleBedroom from "@/assets/lifestyle-bedroom.jpg";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg";
import collectionLiving from "@/assets/collection-living.jpg";
import collectionOffice from "@/assets/collection-office.jpg";

const blogPosts = [
  {
    id: "scandinavian-design-guide",
    title: "The Ultimate Guide to Scandinavian Interior Design",
    excerpt: "Discover the principles of Scandinavian design — minimalism, functionality, and natural beauty. Learn how to transform your Indian home with these timeless concepts.",
    image: heroImg,
    author: "Design Team",
    date: "Feb 10, 2026",
    readTime: "8 min read",
    category: "Design Tips",
    featured: true,
  },
  {
    id: "choosing-right-sofa",
    title: "How to Choose the Perfect Sofa for Your Living Room",
    excerpt: "From fabric selection to size considerations, here's everything you need to know before investing in a sofa that lasts a lifetime.",
    image: collectionLiving,
    author: "Furniture Expert",
    date: "Feb 5, 2026",
    readTime: "6 min read",
    category: "Buying Guide",
  },
  {
    id: "sustainable-furniture",
    title: "Why Sustainable Furniture Matters: Our Commitment to the Planet",
    excerpt: "Learn about FSC-certified wood, eco-friendly finishes, and how Feel Good Industries is leading the charge in sustainable furniture manufacturing in India.",
    image: craftsmanshipImg,
    author: "Sustainability Lead",
    date: "Jan 28, 2026",
    readTime: "5 min read",
    category: "Sustainability",
  },
  {
    id: "dining-room-makeover",
    title: "5 Steps to a Complete Dining Room Makeover",
    excerpt: "Transform your dining space from ordinary to extraordinary with these expert tips on table selection, lighting, and ambiance.",
    image: lifestyleDining,
    author: "Interior Stylist",
    date: "Jan 20, 2026",
    readTime: "7 min read",
    category: "Interior Design",
  },
  {
    id: "bedroom-sanctuary",
    title: "Creating a Bedroom Sanctuary: Tips from Our Design Experts",
    excerpt: "Your bedroom should be your personal retreat. Discover how the right furniture choices can improve both aesthetics and sleep quality.",
    image: lifestyleBedroom,
    author: "Wellness Expert",
    date: "Jan 12, 2026",
    readTime: "6 min read",
    category: "Wellness",
  },
  {
    id: "home-office-setup",
    title: "The Perfect Home Office Setup for Productivity",
    excerpt: "From ergonomic desks to smart storage solutions, here's how to create a home office that keeps you focused and comfortable all day.",
    image: collectionOffice,
    author: "Productivity Coach",
    date: "Jan 5, 2026",
    readTime: "5 min read",
    category: "Home Office",
  },
];

const Blog = () => {
  const featured = blogPosts.find((p) => p.featured);
  const regular = blogPosts.filter((p) => !p.featured);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container-wide px-4 md:px-8 lg:px-16 text-center">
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

      {/* Featured Post */}
      {featured && (
        <section className="section-padding">
          <div className="container-wide">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-xl overflow-hidden border border-border bg-background">
                <div className="image-reveal aspect-[16/10] lg:aspect-auto">
                  <img src={featured.image} alt={featured.title} className="w-full h-full object-cover min-h-[300px]" />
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
                    <span className="flex items-center gap-1"><Calendar size={12} /> {featured.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {featured.readTime}</span>
                  </div>
                  <Link to={`/blog/${featured.id}`} className="btn-primary w-fit text-xs">
                    Read Article <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Latest Articles</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regular.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 80}>
                <Link to={`/blog/${post.id}`} className="bg-background rounded-lg border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
                  <div className="image-reveal aspect-video">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-accent mb-2">{post.category}</span>
                    <h3 className="font-heading font-bold text-foreground text-base mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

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
