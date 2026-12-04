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
      <section className="relative bg-primary text-primary-foreground overflow-hidden">
        <div className="container-wide px-4 md:px-8 lg:px-16 py-8 md:py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left: Editorial Copy & CTAs */}
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-5 lg:space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 text-xs font-bold uppercase tracking-widest text-accent">
                5+ Years • 600+ Commercial Projects
              </div>

              <motion.h1
                className="font-heading font-black text-3xl sm:text-4xl lg:text-6xl leading-[1.05] tracking-tight text-primary-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                Quality Furniture.
                <span className="block text-accent mt-1">Better Spaces.</span>
              </motion.h1>

              <p className="text-sm sm:text-base lg:text-lg text-primary-foreground/80 max-w-xl leading-relaxed">
                Integrated modular furniture, workstations, ergonomic seating, and turnkey commercial interiors for offices, colleges, retail, and hospitality.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/commercial" className="btn-primary">
                  Commercial Solutions <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn-white">
                  Get Free Consultation
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-primary-foreground/15 max-w-lg">
                {[
                  { value: "600+", label: "Projects Delivered" },
                  { value: "5+ yrs", label: "Experience" },
                  { value: "10yr", label: "Warranty" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl sm:text-3xl font-heading font-black text-accent">{stat.value}</p>
                    <p className="text-[11px] sm:text-xs text-primary-foreground/70 uppercase tracking-wider mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Framed Hero Showcase */}
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-primary-foreground/15 shadow-2xl aspect-[16/10] lg:aspect-[5/4]">
                <img
                  src={heroImg}
                  alt="Feel Good Industries modular furniture and interiors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-md rounded-xl p-4 border border-border shadow-lg flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-accent">Peenya, Bengaluru</p>
                    <p className="text-sm font-heading font-bold text-foreground">Modular &amp; Turnkey Interiors</p>
                  </div>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors shrink-0"
                  >
                    View Work <ArrowRight size={14} />
                  </Link>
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
                  className="group bg-background rounded-xl overflow-hidden border border-border shadow-sm hover:border-accent hover:shadow-md transition-all flex flex-col h-full"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-[11px] sm:text-base font-heading font-extrabold text-foreground uppercase mb-1 leading-tight group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="hidden sm:block text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
                        {item.desc}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-accent uppercase tracking-wider mt-1">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <ScrollReveal direction="left" className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                <Home size={14} /> Home Solutions
              </div>
              <h2 className="section-title text-left mb-3">Residential Interiors</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                Complete home interior solutions — from modular kitchens and wardrobes to custom beds, premium sofas, and turnkey homes.
              </p>
              <Link to="/residential" className="btn-primary inline-flex items-center gap-2">
                View All Residential <ArrowRight size={16} />
              </Link>
            </ScrollReveal>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {residentialCategories.map((cat, i) => (
                <ScrollReveal key={cat.slug} delay={i * 70}>
                  <Link
                    to={`/residential/${cat.slug}`}
                    className="group bg-background rounded-xl overflow-hidden border border-border shadow-sm hover:border-accent hover:shadow-md transition-all flex flex-col h-full"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-extrabold text-foreground text-xs sm:text-sm uppercase group-hover:text-accent transition-colors">
                          {cat.name}
                        </h3>
                        <p className="text-muted-foreground text-[11px] mt-1 line-clamp-2">{cat.tagline}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-accent uppercase tracking-wider mt-2.5">
                        Explore <ArrowRight size={11} />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SHOP BY FURNITURE CATEGORIES ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
                  Ergonomic Seating
                </span>
                <h2 className="section-title text-left mb-0">Shop Chairs by Category</h2>
              </div>
              <Link to="/commercial/chairs" className="btn-outline self-start sm:self-auto text-xs">
                View All Chairs <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-3 md:grid-flow-col md:auto-cols-fr gap-3 sm:gap-5">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 80}>
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="group bg-secondary rounded-2xl p-2.5 sm:p-4 border border-border hover:border-accent hover:shadow-md transition-all flex flex-col items-center text-center h-full"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-background mb-2.5 sm:mb-3 border border-border/60">
                    <img
                      src={cat.image_url || "/placeholder.svg"}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-[11px] sm:text-sm font-heading font-extrabold text-foreground group-hover:text-accent transition-colors uppercase tracking-wide leading-tight">
                    {cat.name}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold text-accent uppercase tracking-wider mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ArrowRight size={11} />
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
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
                  Top Picks
                </span>
                <h2 className="section-title text-left mb-1">Bestselling Furniture</h2>
                <p className="text-sm text-muted-foreground">
                  Handpicked favourites loved by offices and homeowners across India.
                </p>
              </div>
              <Link to="/products" className="btn-outline self-start sm:self-auto text-xs">
                View All Products <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {featuredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <Link
                  to={`/products/${product.id}`}
                  className="group bg-background rounded-2xl overflow-hidden border border-border shadow-sm hover:border-accent hover:shadow-md transition-all flex flex-col h-full"
                >
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                    <img
                      src={product.image_url || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    {product.tag && (
                      <span className="absolute top-2.5 left-2.5 bg-accent text-accent-foreground text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-accent mb-1">
                        {product.category}
                      </p>
                      <h3 className="font-heading font-extrabold text-foreground text-xs sm:text-base mb-1.5 line-clamp-1 group-hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                      <p className="hidden sm:block text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between text-[10px] sm:text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors">
                      <span>View Details</span>
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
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
      <section className="section-padding bg-[#2C221E] text-primary-foreground">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5 order-2 lg:order-1">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/15 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                Dining &amp; Cafeteria Collection
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black uppercase leading-tight mb-4">
                The Art of<br />Gathering
              </h2>
              <p className="text-primary-foreground/75 mb-6 leading-relaxed text-sm md:text-base">
                Solid hardwood dining tables, plastic-shell cafe chairs, and high stools — engineered for modern cafeterias, breakout zones, and dining spaces.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-8">
                {["Cafeteria Tables", "Cafe Chairs", "High Stools"].map((tag) => (
                  <div
                    key={tag}
                    className="rounded-xl bg-primary-foreground/5 border border-primary-foreground/15 px-3 py-2.5 text-center"
                  >
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-primary-foreground">
                      {tag}
                    </p>
                  </div>
                ))}
              </div>
              <Link to="/products?category=Dining" className="btn-primary inline-flex items-center gap-2">
                Shop Dining <ArrowRight size={16} />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right" className="lg:col-span-7 order-1 lg:order-2">
              <div className="image-reveal rounded-2xl overflow-hidden shadow-2xl border border-primary-foreground/15">
                <img
                  src={lifestyleDining}
                  alt="Beautiful dining room"
                  className="w-full h-[260px] sm:h-[340px] md:h-[420px] object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <ScrollReveal direction="left" className="lg:col-span-5 lg:sticky lg:top-24">
              <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                Our Advantage
              </span>
              <h2 className="section-title text-left mb-3">Why Choose Feel Good?</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                5+ years of modular furniture manufacturing with 600+ successfully delivered commercial projects across office spaces, colleges, retail, hospitality, and F&amp;B.
              </p>
              <Link to="/about" className="btn-outline inline-flex items-center gap-2">
                Learn More About Us <ArrowRight size={16} />
              </Link>
            </ScrollReveal>

            <div className="lg:col-span-7 space-y-4">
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
                <ScrollReveal key={item.num} delay={i * 70}>
                  <div className="flex items-start gap-4 sm:gap-5 bg-background rounded-2xl p-5 sm:p-6 border border-border shadow-sm hover:border-accent transition-colors">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent/10 text-accent font-heading font-black text-base shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-heading font-extrabold text-foreground text-base mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
                  Client Stories
                </span>
                <h2 className="section-title text-left mb-0">What Our Customers Say</h2>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border self-start sm:self-auto">
                <Star size={14} className="fill-accent text-accent" />
                <span className="text-xs font-bold text-foreground uppercase tracking-wider">4.9 / 5 Average Rating</span>
              </div>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-background rounded-2xl p-6 md:p-7 border border-border border-t-4 border-t-accent shadow-sm h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} size={14} className="fill-accent text-accent" />
                        ))}
                      </div>
                      <Quote size={20} className="text-accent/30" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                      "{t.text}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/70">
                    <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-heading font-bold text-sm flex items-center justify-center shrink-0">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.city}</p>
                    </div>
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
      <section className="section-padding bg-background border-y border-border">
        <div className="container-wide">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 inline-block">
              Our Track Record
            </span>
            <h2 className="section-title mb-2">Built for Scale &amp; Precision</h2>
            <p className="text-sm text-muted-foreground">
              Delivering modular furniture, ergonomic seating, and turnkey commercial interiors across India.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "600+", label: "Commercial Projects", sub: "Offices, Colleges & Retail" },
              { value: "5+", label: "Years Experience", sub: "Modular Manufacturing" },
              { value: "100%", label: "Integrated Solutions", sub: "Design to Installation" },
              { value: "10yr", label: "Warranty", sub: "Commercial-Grade Build" },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80}>
                <div className="text-center p-6 rounded-2xl bg-secondary border border-border h-full">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-primary leading-none">
                    {s.value}
                  </p>
                  <div className="w-10 h-1 bg-accent mx-auto my-3 rounded-full" />
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-foreground font-bold">
                    {s.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1">{s.sub}</p>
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
            <div className="rounded-2xl overflow-hidden border border-border shadow-xl grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 bg-background p-7 md:p-12 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-4">
                    Get Started Today
                  </span>
                  <h2 className="text-2xl md:text-4xl font-heading font-black text-foreground uppercase mb-3 leading-tight">
                    Ready to Transform Your Space?
                  </h2>
                  <p className="text-muted-foreground text-sm md:text-base max-w-xl leading-relaxed mb-6">
                    Whether you need modular workstations, ergonomic seating, or a complete turnkey commercial interior — our team in Bengaluru is ready to help.
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-border text-xs text-muted-foreground">
                  <span>📞 +91 76187 17131</span>
                  <span>✉ sales@feelgoodindustries.in</span>
                  <span>📍 Peenya 2nd Stage, Bengaluru</span>
                </div>
              </div>

              <div className="lg:col-span-5 bg-primary text-primary-foreground p-7 md:p-12 flex flex-col justify-center gap-4">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Book a Consultation
                </p>
                <p className="text-sm text-primary-foreground/80 leading-relaxed mb-2">
                  Get a tailored layout plan, material samples, and transparent pricing for your project.
                </p>
                <Link to="/contact" className="btn-primary w-full justify-center">
                  Get Free Consultation <ArrowRight size={16} />
                </Link>
                <Link to="/gallery" className="btn-white w-full justify-center">
                  View Our Work
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
