import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { residentialCategories } from "@/data/residential";
import { commercialCategories } from "@/data/commercial";
import heroImg from "@/assets/hero-main.jpg?format=webp";
import lifestyleDining from "@/assets/lifestyle-dining.jpg?format=webp";
import lifestyleBedroom from "@/assets/lifestyle-bedroom.jpg?format=webp";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg?format=webp";
import collectionLiving from "@/assets/collection-living.jpg?format=webp";
import collectionOffice from "@/assets/collection-office.jpg?format=webp";
import collectionBedroom from "@/assets/collection-bedroom.jpg?format=webp";
import collectionDining from "@/assets/collection-dining.jpg?format=webp";
import { ArrowRight, Star, Quote, Instagram, Play, Send, Sparkles, Home, Building2 } from "lucide-react";

const testimonials = [
  { name: "Priya Sharma", city: "Mumbai", text: "The quality is absolutely world-class. Our Nordisk sofa has been the centerpiece of our living room for 3 years and still looks brand new.", rating: 5 },
  { name: "Rajesh Kumar", city: "Delhi", text: "Fantastic craftsmanship! The Alma dining table is stunning. Every guest compliments it. Worth every rupee.", rating: 5 },
  { name: "Ananya Patel", city: "Bengaluru", text: "Feel Good Industries transformed our home. The design consultation was exceptional and delivery was on time.", rating: 5 },
];

const instagramPosts = [
  { image: collectionLiving, likes: "2.4k" },
  { image: lifestyleDining, likes: "1.8k" },
  { image: collectionBedroom, likes: "3.1k" },
  { image: craftsmanshipImg, likes: "1.5k" },
  { image: collectionOffice, likes: "2.0k" },
  { image: collectionDining, likes: "2.7k" },
];

const Index = () => {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [prodRes, catRes] = await Promise.all([
        supabase.from("products").select("*").eq("status", "active").order("sort_order").limit(4),
        supabase.from("categories").select("*").order("sort_order"),
      ]);
      setFeaturedProducts(prodRes.data ?? []);
      setCategories(catRes.data ?? []);
    };
    fetchData();
  }, []);

  return (
    <Layout>
      <SEOHead
        title="Feel Good Industries | Executive Chairs & Interiors"
        description="Feel Good Industries delivers executive chairs, task seating, visitor chairs, training chairs, and commercial interior solutions across India."
        keywords="Feel Good Industries, executive chairs, task chairs, visitor chairs, training chairs, office chairs, commercial interiors, ergonomic chairs, Bengaluru furniture, home interiors"
        canonical="https://feelgoodindustries.in/"
      />
      {/* ===== HERO BANNER ===== */}
      <section className="relative min-h-[64svh] md:min-h-[100svh] flex items-center overflow-hidden bg-primary">
        <img src={heroImg} alt="Premium furniture & interior design by Feel Good Industries" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/40 md:bg-foreground/40" />
        {/* Extra bottom gradient on mobile for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/45 to-transparent md:hidden" />
        
        <div className="relative z-10 container-wide w-full px-4 md:px-8 lg:px-16 pt-20 md:pt-24 pb-6 md:pb-12">
          <div className="grid min-h-[44svh] md:min-h-[calc(100svh-9rem)] grid-rows-[1fr_auto] md:grid-cols-[minmax(0,1fr)_380px] md:grid-rows-1 gap-4 md:gap-12 items-end md:items-center">
            {/* Copy block */}
            <div className="flex items-end md:items-center h-full">
              <div className="max-w-[34rem] animate-fade-up">
                <div className="md:hidden max-w-[16.75rem] ml-0 mr-auto mb-2 -translate-y-6">
                  <motion.h1
                    className="font-heading font-extrabold text-primary-foreground leading-[0.92] mb-3 tracking-[-0.04em] drop-shadow-[0_10px_24px_hsl(var(--foreground)/0.35)]"
                    initial="hidden"
                    animate="show"
                    variants={{
                      hidden: { opacity: 0 },
                      show: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.12,
                        },
                      },
                    }}
                  >
                    {['Elegant', 'Spaces'].map((word) => (
                      <motion.span
                        key={word}
                        className="block text-[2.1rem] not-italic"
                        variants={{
                          hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
                          show: { opacity: 1, y: 0, filter: 'blur(0px)' },
                        }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.h1>
                  <p className="text-[0.76rem] font-heading font-semibold not-italic text-primary-foreground/95 mb-3 tracking-[0.12em] uppercase leading-snug">Transform Your Home With Style</p>
                  <p className="text-primary-foreground text-[0.92rem] leading-6 mb-4 max-w-[16.5rem] border border-primary-foreground/25 bg-foreground/18 backdrop-blur-sm rounded-xl px-3 py-2">
                    We bring beauty, functionality, and personality to every corner of your home. Let us design your dream space today.
                  </p>
                  <Link to="/contact" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-sm px-5 py-2.5 rounded-full shadow-lg hover:opacity-90 transition-opacity">
                    Get Started <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="hidden md:block max-w-[36rem] rounded-[1.75rem] border border-primary-foreground/20 bg-foreground/18 backdrop-blur-sm px-6 py-7 lg:px-8 lg:py-8 shadow-2xl">
                  <motion.h1
                    className="font-heading font-extrabold text-primary-foreground leading-[1.02] tracking-[-0.02em] drop-shadow-[0_10px_28px_hsl(var(--foreground)/0.35)]"
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.span
                      className="block text-2xl lg:text-3xl not-italic"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Interiors you'll love.
                    </motion.span>
                    <motion.span
                      className="block text-xl lg:text-2xl mt-2 font-semibold text-primary-foreground/92 not-italic tracking-[-0.015em]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Without the stress!
                    </motion.span>
                  </motion.h1>

                  <div className="mt-10 inline-flex flex-wrap items-center gap-x-10 gap-y-3 rounded-full bg-foreground/25 px-6 py-4 backdrop-blur-sm border border-primary-foreground/10 shadow-xl animate-fade-up-delay">
                    {[
                      { value: "500+", label: "Projects Delivered" },
                      { value: "10yr", label: "Warranty" },
                      { value: "4.9★", label: "Google Rating" },
                    ].map((stat) => (
                      <div key={stat.label} className="flex items-center gap-2">
                        <span className="text-3xl font-heading font-black text-accent">{stat.value}</span>
                        <span className="text-xs text-primary-foreground/75 uppercase tracking-[0.18em] leading-tight">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Card */}
            <div className="hidden md:flex w-full justify-end animate-fade-up-delay">
              <div className="w-[380px] shrink-0 translate-y-6 lg:translate-y-8">
                <div className="bg-background/95 backdrop-blur-md rounded-[2rem] p-8 shadow-2xl border border-primary-foreground/10">
                  <h2 className="font-heading font-bold text-foreground text-2xl mb-1">Book Free Consultation</h2>
                  <p className="text-muted-foreground text-xs mb-6">Get a personalised design plan for your home</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      window.location.href = "/contact";
                    }}
                    className="flex flex-col gap-4"
                  >
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full border border-border rounded-lg px-4 py-3 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                    <input
                      type="tel"
                      placeholder="Enter your mobile number"
                      className="w-full border border-border rounded-lg px-4 py-3 text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                    />
                    <button type="submit" className="btn-primary w-full justify-center text-base py-4">
                      Submit <Send size={16} />
                    </button>
                  </form>
                  <p className="text-[10px] text-muted-foreground mt-4 text-center leading-relaxed">
                    By submitting, you agree to our privacy policy and terms of use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRENDING STRIP ===== */}
      <section className="bg-accent/5 border-y border-accent/10 py-4 overflow-hidden">
        <div className="flex items-center gap-6 animate-marquee whitespace-nowrap">
          {Array.from({ length: 3 }).map((_, rep) => (
            <div key={rep} className="flex items-center gap-6">
              <span className="flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest"><Sparkles size={14} /> Trending Now</span>
              <span className="text-sm text-muted-foreground">Modular Kitchen Designs</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span className="text-sm text-muted-foreground">Premium Sofa Collection</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span className="text-sm text-muted-foreground">Turnkey Home Interiors</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span className="text-sm text-muted-foreground">Office Workstation Solutions</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40" />
              <span className="text-sm text-muted-foreground">Free Design Consultation</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/40 mr-6" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== WHAT WE DO ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">What We Do</h2>
            <p className="section-subtitle">Two specialized interior verticals tailored for homes and workspaces.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <Link to="/residential" className="relative aspect-[4/3] rounded-xl overflow-hidden group block">
                <img src={lifestyleBedroom} alt="Residential interiors" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">Homes designed with care</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground uppercase mb-2">Residential Interiors</h3>
                  <p className="text-primary-foreground/70 text-sm mb-4">Modular kitchens, wardrobes, bedrooms, premium sofas, and turnkey home interiors crafted around your lifestyle.</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-accent uppercase tracking-wider">
                    Explore Residential <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Link to="/commercial" className="relative aspect-[4/3] rounded-xl overflow-hidden group block">
                <img src={collectionOffice} alt="Commercial interiors" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">Workspaces built to perform</span>
                  <h3 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground uppercase mb-2">Commercial Interiors</h3>
                  <p className="text-primary-foreground/70 text-sm mb-4">Workstations, chairs, demountable partitions, and ergonomic office solutions for modern business environments.</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-accent uppercase tracking-wider">
                    Explore Commercial <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== RESIDENTIAL INTERIORS ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Home size={20} className="text-accent" />
              <h2 className="section-title">Residential Interiors</h2>
            </div>
            <p className="section-subtitle">Complete home interior solutions — from modular kitchens to turnkey homes.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {residentialCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 80}>
                <Link to={`/residential/${cat.slug}`} className="group block">
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="font-heading font-bold text-primary-foreground text-sm uppercase">{cat.name}</h3>
                      <p className="text-primary-foreground/60 text-[10px] mt-0.5">{cat.tagline}</p>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-8">
              <Link to="/residential" className="btn-outline">View All Residential Services <ArrowRight size={16} /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== SHOP BY FURNITURE CATEGORIES ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Shop Chairs by Category</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 100}>
                <Link to={`/products?category=${encodeURIComponent(cat.name)}`} className="category-circle">
                  <div className="category-circle-img">
                    <img src={cat.image_url || "/placeholder.svg"} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm md:text-base font-bold text-foreground group-hover:text-accent transition-colors uppercase tracking-wide">
                    {cat.name}
                  </span>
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
            <h2 className="section-title">Bestselling Furniture</h2>
            <p className="section-subtitle">Handpicked favourites loved by thousands of happy homeowners across India.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {featuredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <Link to={`/products/${product.id}`} className="product-card">
                  <div className="relative aspect-square bg-muted image-reveal">
                    <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                    {product.tag && (
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-accent text-accent-foreground text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-3 py-0.5 sm:py-1 rounded-full">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 sm:p-4">
                    <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-accent mb-0.5">{product.category}</p>
                    <h3 className="font-heading font-bold text-foreground text-xs sm:text-base mb-0.5 line-clamp-1">{product.name}</h3>
                    <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1 sm:line-clamp-2 hidden sm:block">{product.description}</p>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-accent mt-1.5 sm:mt-3 uppercase tracking-wider">
                      View <ArrowRight size={10} />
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

      {/* ===== COMMERCIAL INTERIORS ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Building2 size={20} className="text-accent" />
              <h2 className="section-title">Commercial Interiors</h2>
            </div>
            <p className="section-subtitle">Workstations, chairs, partitions & ergonomic solutions for modern offices.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {commercialCategories.map((cat, i) => (
              <ScrollReveal key={cat.slug} delay={i * 80}>
                <Link to={`/commercial/${cat.slug}`} className="product-card block group">
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden image-reveal">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <h3 className="font-heading font-bold text-primary-foreground text-sm uppercase">{cat.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{cat.description}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-wider">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <div className="text-center mt-8">
              <Link to="/commercial" className="btn-outline">View All Commercial Solutions <ArrowRight size={16} /></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== LIFESTYLE BANNER - DINING ===== */}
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
                    { title: "Furniture + Interiors Under One Roof", desc: "We're not just a furniture brand — we design, build, and deliver complete spaces. 50% furniture, 50% interiors." },
                    { title: "Handcrafted by Master Artisans", desc: "Each piece passes through 47 quality checkpoints before earning the Feel Good mark." },
                    { title: "10-Year Ironclad Warranty", desc: "Built to last generations. We stand behind every product and project we create." },
                    { title: "White Glove Delivery & Installation", desc: "Professional delivery, assembly, and placement — from a single chair to a full home interior." },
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

      {/* ===== VIDEO / BRAND STORY ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Our Story in Motion</h2>
            <p className="section-subtitle">Watch how our artisans bring raw materials to life, creating pieces that last generations.</p>
            <div className="section-divider" />
          </ScrollReveal>
          <ScrollReveal>
            <div className="relative aspect-video max-w-4xl mx-auto rounded-xl overflow-hidden border border-border group cursor-pointer">
              <img src={craftsmanshipImg} alt="Brand story video" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent flex items-center justify-center shadow-2xl shadow-accent/40 group-hover:scale-110 transition-transform">
                  <Play size={28} className="text-accent-foreground ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                <p className="text-primary-foreground text-xs font-bold uppercase tracking-widest">Behind the Scenes</p>
                <p className="text-primary-foreground/60 text-xs mt-1">3:24 min</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="bg-background rounded-lg p-5 md:p-8 border border-border h-full flex-shrink-0 w-72 snap-start md:w-auto">
                  <Quote size={20} className="text-accent/30 mb-3" />
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={12} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">"{t.text}"</p>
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

      {/* ===== INSTAGRAM FEED ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-3 mb-2">
              <Instagram size={24} className="text-accent" />
              <h2 className="section-title">Follow Us on Instagram</h2>
            </div>
            <p className="section-subtitle">@feelgoodindustries — Daily inspiration for your home & office</p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 lg:grid-cols-6 md:overflow-visible md:pb-0">
            {instagramPosts.map((post, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-square rounded-lg overflow-hidden group cursor-pointer flex-shrink-0 w-40 snap-start md:w-auto"
                >
                  <img src={post.image} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      ♥ {post.likes}
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-primary py-8 md:py-16">
        <div className="container-wide px-4 md:px-8 lg:px-16">
          <div className="flex flex-col divide-y divide-primary-foreground/10 md:divide-y-0 md:grid md:grid-cols-4 md:gap-8">
            {[
              { value: "500+", label: "Unique Designs" },
              { value: "12+", label: "Years of Craft" },
              { value: "10K+", label: "Happy Homes & Offices" },
              { value: "100%", label: "Sustainable" },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="flex items-center justify-between py-3 md:py-0 md:flex-col md:text-center">
                  <p className="text-xs md:text-sm uppercase tracking-widest text-primary-foreground/60">{s.label}</p>
                  <p className="text-2xl md:text-4xl font-heading font-black text-accent">{s.value}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>


      {/* ===== FINAL CTA ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-20 text-center">
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-heading font-black text-primary-foreground uppercase mb-4">
                Ready to Transform Your Space?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
                Whether you need premium furniture, a modular kitchen, or a complete office setup — our experts are here to help.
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
