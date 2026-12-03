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
                    {['Quality', 'Spaces'].map((word) => (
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
                  <p className="text-[0.76rem] font-heading font-semibold not-italic text-primary-foreground/95 mb-3 tracking-[0.12em] uppercase leading-snug">Modular Furniture &amp; Interiors</p>
                  <p className="text-primary-foreground text-[0.92rem] leading-6 mb-4 max-w-[16.5rem] border border-primary-foreground/25 bg-foreground/18 backdrop-blur-sm rounded-xl px-3 py-2">
                    5+ years of modular furniture manufacturing &amp; 600+ commercial projects delivered across India.
                  </p>
                  <Link to="/contact" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-sm px-5 py-2.5 rounded-full shadow-lg hover:opacity-90 transition-opacity">
                    Get Started <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="hidden md:block max-w-[38rem] rounded-[1.75rem] border border-primary-foreground/20 bg-foreground/20 backdrop-blur-md px-7 py-8 lg:px-9 lg:py-9 shadow-2xl">
                  <p className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-accent mb-3">
                    5+ Years • 600+ Commercial Projects
                  </p>
                  <motion.h1
                    className="font-heading font-extrabold text-primary-foreground leading-[1.05] tracking-[-0.02em] drop-shadow-[0_10px_28px_hsl(var(--foreground)/0.35)]"
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <motion.span
                      className="block text-3xl lg:text-4xl not-italic"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Quality Furniture. Better Spaces.
                    </motion.span>
                    <motion.span
                      className="block text-lg lg:text-xl mt-3 font-medium text-primary-foreground/90 not-italic tracking-[-0.01em]"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Integrated modular furniture, workstations, ergonomic seating &amp; turnkey interiors.
                    </motion.span>
                  </motion.h1>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link to="/commercial" className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold text-sm px-6 py-3 rounded-full shadow-lg hover:opacity-90 transition-opacity">
                      Commercial Solutions <ArrowRight size={16} />
                    </Link>
                    <Link to="/products" className="inline-flex items-center gap-2 border border-primary-foreground/30 bg-foreground/20 text-primary-foreground font-semibold text-sm px-6 py-3 rounded-full hover:bg-foreground/35 transition-colors">
                      Explore Products
                    </Link>
                  </div>

                  <div className="mt-8 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-full bg-foreground/25 px-6 py-3.5 backdrop-blur-sm border border-primary-foreground/10 shadow-xl animate-fade-up-delay">
                    {[
                      { value: "600+", label: "Projects Delivered" },
                      { value: "5+ yrs", label: "Experience" },
                      { value: "10yr", label: "Warranty" },
                    ].map((stat) => (
                      <div key={stat.label} className="flex items-center gap-2">
                        <span className="text-2xl lg:text-3xl font-heading font-black text-accent">{stat.value}</span>
                        <span className="text-xs text-primary-foreground/75 uppercase tracking-[0.16em] leading-tight">{stat.label}</span>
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
            <p className="section-subtitle">
              Integrated modular furniture &amp; commercial interior solutions built for modern workspaces.
            </p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              {
                title: "Modular Furniture",
                desc: "Panel-based & desk-based workstations, cabins, meeting & training rooms, and storage solutions.",
                image: collectionOffice,
                to: "/commercial/workstations",
              },
              {
                title: "Lab Furniture",
                desc: "ESD workstations, lab cabinets, testing tables, and ESD chairs engineered for technical labs.",
                image: lifestyleBedroom,
                to: "/commercial/workstations",
              },
              {
                title: "Chairs and Lounge Furniture",
                desc: "Executive, task, visitor, cafe, training chairs, high stools, and 2/3-seater lounge seating.",
                image: collectionOffice,
                to: "/commercial/chairs",
              },
              {
                title: "Smart Desk",
                desc: "Sit-stand tables, motorised & hydraulic height-adjustable tables, and foldable tables.",
                image: lifestyleBedroom,
                to: "/commercial/ergonomic-products",
              },
              {
                title: "Storages & Pedestal",
                desc: "Wooden pedestals, metal pedestals, common storages (900/1200/2100mm), and foldable storages.",
                image: collectionOffice,
                to: "/commercial/workstations",
              },
              {
                title: "Accessories",
                desc: "Monitor arms, laptop locks, edge stoppers, writing boards, pen holders, and footrests.",
                image: lifestyleBedroom,
                to: "/commercial/ergonomic-products",
              },
              {
                title: "Workstations",
                desc: "60mm tile-based, desk-based, linear, L-shape, and 120-degree modular workstation systems.",
                image: collectionOffice,
                to: "/commercial/workstations",
              },
              {
                title: "Cabin Furnitures",
                desc: "Executive cabin desks and under-structures tailored for leadership and private offices.",
                image: lifestyleBedroom,
                to: "/commercial/workstations",
              },
              {
                title: "Conference Tables",
                desc: "Meeting and boardroom tables with integrated power/data boxes and matching under-structures.",
                image: collectionOffice,
                to: "/commercial/workstations",
              },
              {
                title: "Cafeteria",
                desc: "Cafe tables, dining tables, plastic shell chairs, and high stools for breakout & dining areas.",
                image: lifestyleBedroom,
                to: "/products?category=Dining",
              },
              {
                title: "Loose Furnitures",
                desc: "Lounge seating, waiting area sofas, visitor chairs, and flexible breakout furniture.",
                image: collectionOffice,
                to: "/commercial/chairs",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 70}>
                <Link
                  to={item.to}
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
                    <h3 className="text-xs sm:text-lg lg:text-xl font-heading font-black text-primary-foreground uppercase mb-1 sm:mb-1.5 leading-tight">
                      {item.title}
                    </h3>
                    <p className="hidden sm:block text-primary-foreground/80 text-xs sm:text-sm mb-3 line-clamp-2">
                      {item.desc}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-accent uppercase tracking-wider">
                      Explore <ArrowRight size={12} />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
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
          <div className="grid grid-cols-3 md:grid-flow-col md:auto-cols-fr gap-3 sm:gap-6 md:gap-8">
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
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-7">
              <div className="image-reveal rounded-2xl overflow-hidden shadow-xl border border-border">
                <img
                  src={lifestyleDining}
                  alt="Beautiful dining room"
                  className="w-full h-[320px] md:h-[440px] object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" className="lg:col-span-5">
              <div className="bg-background rounded-2xl p-6 md:p-10 border border-border shadow-sm">
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">
                  Dining Collection
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-black text-foreground uppercase leading-tight mb-4">
                  The Art of<br />Gathering
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base">
                  Solid hardwood tables, sculpted chairs, and cafeteria &amp; dining setups — every element designed for memorable meals and collaborative spaces.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {["Cafeteria Tables", "Cafe Chairs", "High Stools"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-secondary text-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to="/products?category=Dining" className="btn-primary inline-flex items-center gap-2">
                  Shop Dining <ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">Why Choose Feel Good?</h2>
            <p className="section-subtitle">
              5+ years of modular furniture manufacturing with 600+ successfully delivered commercial projects across India.
            </p>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Integrated Interior Solutions",
                desc: "From manufacturing modular furniture to executing interior works, flooring, and demountable partitions under one roof.",
              },
              {
                num: "02",
                title: "600+ Commercial Projects",
                desc: "Proven track record across office spaces, colleges, retail, hospitality, and F&B environments.",
              },
              {
                num: "03",
                title: "10-Year Ironclad Warranty",
                desc: "Commercial-grade durability and precision engineering built to last across every workstation and chair.",
              },
              {
                num: "04",
                title: "End-to-End After-Sale Service",
                desc: "White-glove delivery, professional installation, and dedicated after-sales support for every product we supply.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.num} delay={i * 80}>
                <div className="bg-secondary rounded-2xl p-6 md:p-7 border border-border h-full flex flex-col justify-between hover:border-accent transition-colors">
                  <div>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-accent-foreground font-heading font-extrabold text-sm mb-5">
                      {item.num}
                    </span>
                    <h3 className="font-heading font-bold text-foreground text-base mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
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
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <Instagram size={22} className="text-accent" />
                  <span className="text-xs font-bold uppercase tracking-widest text-accent">@feelgoodindustries</span>
                </div>
                <h2 className="section-title text-left mb-1">Follow Us on Instagram</h2>
                <p className="text-sm text-muted-foreground">Daily inspiration for your workspace &amp; commercial interiors</p>
              </div>
              <a
                href="https://www.instagram.com/feelgoodindustries/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 self-start md:self-auto"
              >
                <Instagram size={16} /> Follow @feelgoodindustries <ArrowRight size={16} />
              </a>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramPosts.map((post, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <a
                  href="https://www.instagram.com/feelgoodindustries/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-square rounded-xl overflow-hidden group cursor-pointer border border-border shadow-sm"
                >
                  <img src={post.image} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/50 transition-colors flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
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
      <section className="bg-primary py-12 md:py-20">
        <div className="container-wide px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">
                Our Track Record
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-black text-primary-foreground uppercase leading-tight mb-3">
                Built for Scale &amp; Precision
              </h2>
              <p className="text-sm text-primary-foreground/70 leading-relaxed">
                Delivering modular furniture, ergonomic seating, and turnkey commercial interiors for offices, colleges, retail, and hospitality.
              </p>
            </ScrollReveal>
            <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-8">
              {[
                { value: "600+", label: "Commercial Projects" },
                { value: "5+", label: "Years Experience" },
                { value: "100%", label: "Integrated Solutions" },
                { value: "10yr", label: "Warranty" },
              ].map((s, i) => (
                <ScrollReveal key={s.label} delay={i * 100}>
                  <div className="border-l-2 border-accent pl-5 py-1">
                    <p className="text-3xl md:text-5xl font-heading font-black text-accent leading-none mb-2">{s.value}</p>
                    <p className="text-xs md:text-sm uppercase tracking-widest text-primary-foreground/80 font-semibold">{s.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ===== FINAL CTA ===== */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16 border border-primary-foreground/10 shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 text-left">
                  <span className="text-accent text-xs font-bold uppercase tracking-widest mb-3 inline-block">
                    Get Started Today
                  </span>
                  <h2 className="text-2xl md:text-4xl font-heading font-black text-primary-foreground uppercase mb-3 leading-tight">
                    Ready to Transform Your Space?
                  </h2>
                  <p className="text-primary-foreground/75 text-sm md:text-base max-w-xl leading-relaxed">
                    Whether you need modular workstations, ergonomic seating, or a complete turnkey commercial interior — our team in Bengaluru is ready to help.
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end justify-end gap-4">
                  <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">
                    Get Free Consultation <ArrowRight size={16} />
                  </Link>
                  <Link to="/gallery" className="btn-white w-full sm:w-auto justify-center">
                    View Our Work
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
