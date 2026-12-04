import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/product-sofa.jpg?format=webp";

interface Product {
  id: string;
  name: string;
  description: string | null;
  category: string;
  image_url: string | null;
  status: string;
  tag: string | null;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
}

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const [prodRes, catRes] = await Promise.all([
        supabase.from("products").select("*").eq("status", "active").order("sort_order"),
        supabase.from("categories").select("*").order("sort_order"),
      ]);
      setProducts(prodRes.data ?? []);
      setCategories(catRes.data ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory, products]);

  const allCategories = ["All", ...categories.map((c) => c.name)];

  return (
    <Layout>
      <SEOHead
        title="Executive & Task Chairs | Feel Good Industries"
        description="Explore high back, medium back, visitor, low back, premium, and training chairs from Feel Good Industries. Ergonomic office seating for every workspace."
        keywords="executive chairs, task chairs, high back chairs, medium back chairs, visitor chairs, training chairs, office seating, Feel Good Industries"
        canonical="https://feelgoodindustries.in/products"
      />
      {/* Header */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Our furniture products" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">
            Our Products
          </h1>
          <p className="text-primary-foreground/70 mt-3 max-w-lg mx-auto text-sm">
            Each piece is designed with intention — where form meets function in perfect harmony.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b bg-background sticky top-16 z-40">
        <div className="container-wide px-4 md:px-8 lg:px-16 py-3">
          {/* Mobile Flipkart-style Dropdown */}
          <div className="md:hidden flex items-center justify-between gap-3">
            <label htmlFor="mobile-category-filter" className="text-xs font-bold uppercase tracking-wider text-muted-foreground shrink-0">
              Filter by:
            </label>
            <select
              id="mobile-category-filter"
              value={activeCategory}
              onChange={(e) => {
                const val = e.target.value;
                val === "All" ? setSearchParams({}) : setSearchParams({ category: val });
              }}
              className="flex-1 bg-secondary text-foreground text-xs font-bold uppercase tracking-wider px-3.5 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop Category Pills */}
          <div className="hidden md:flex gap-2 overflow-x-auto scrollbar-hide">
            {allCategories.map((cat) => (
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
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-padding">
        <div className="container-wide">
          {loading ? (
            <p className="text-center text-muted-foreground py-20">Loading products...</p>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {filtered.map((product, i) => (
                  <ScrollReveal key={product.id} delay={i * 60}>
                    <Link to={`/products/${product.id}`} className="product-card block">
                      <div className="relative aspect-square bg-muted image-reveal">
                        <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
                        {product.tag && (
                          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                            {product.tag}
                          </span>
                        )}
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{product.category}</p>
                        <h3 className="font-heading font-bold text-foreground text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-accent uppercase tracking-wider">
                          View Details <ArrowRight size={12} />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
              {filtered.length === 0 && (
                <p className="text-center text-muted-foreground py-20">No products found in this category.</p>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
