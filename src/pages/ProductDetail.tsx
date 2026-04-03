import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { absoluteImageUrl, truncateMeta, SITE } from "@/lib/seo";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string | null;
  category: string;
  image_url: string | null;
  status: string;
  tag: string | null;
}

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      const { data } = await supabase.from("products").select("*").eq("id", id).single();
      setProduct(data);
      if (data) {
        const { data: rel } = await supabase
          .from("products")
          .select("*")
          .eq("category", data.category)
          .eq("status", "active")
          .neq("id", data.id)
          .limit(3);
        setRelated(rel ?? []);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <SEOHead
          title="Product | Feel Good Industries"
          description="Loading product details — executive and task chairs, office seating from Feel Good Industries."
          keywords="office chairs, Feel Good Industries, products"
          canonical={`${SITE}/products`}
        />
        <section className="section-padding text-center py-32">
          <p className="text-muted-foreground">Loading...</p>
        </section>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <SEOHead
          title="Product not found | Feel Good Industries"
          description="This product could not be found. Browse our executive chairs and office seating."
          noIndex
        />
        <section className="section-padding text-center py-32">
          <h1 className="text-2xl font-heading font-bold text-foreground">Product not found</h1>
          <Link to="/products" className="text-accent mt-4 inline-block text-sm font-semibold">← Back to Products</Link>
        </section>
      </Layout>
    );
  }

  const metaDesc = product.description
    ? truncateMeta(product.description)
    : `${product.name} — ${product.category} seating from Feel Good Industries. Premium office chairs and furniture across India.`;

  return (
    <Layout>
      <SEOHead
        title={`${product.name} | Feel Good Industries`}
        description={metaDesc}
        keywords={`${product.name}, ${product.category}, executive chairs, office furniture, task chairs, Feel Good Industries`}
        canonical={`${SITE}/products/${product.id}`}
        ogImage={absoluteImageUrl(product.image_url)}
      />
      {/* Breadcrumb */}
      <div className="bg-secondary py-3">
        <div className="container-wide px-4 md:px-8 lg:px-16 flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-accent transition-colors">Products</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">
            <ScrollReveal direction="left">
              <div className="aspect-square rounded-lg overflow-hidden bg-secondary">
                <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex flex-col justify-center">
                {product.tag && (
                  <span className="inline-block self-start bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                    {product.tag}
                  </span>
                )}
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">{product.category}</p>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-black text-foreground uppercase mb-4">
                  {product.name}
                </h1>
                <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

                <div className="grid grid-cols-3 gap-4 mb-8 py-6 border-y border-border">
                  {[
                    { icon: Truck, label: "Free Delivery" },
                    { icon: ShieldCheck, label: "10-Year Warranty" },
                    { icon: RotateCcw, label: "Easy Returns" },
                  ].map((b) => (
                    <div key={b.label} className="flex flex-col items-center text-center gap-1">
                      <b.icon size={20} className="text-accent" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{b.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary">Enquire Now <ArrowRight size={16} /></Link>
                  <Link to="/products" className="btn-outline"><ArrowLeft size={16} /> All Products</Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {related.length > 0 && (
            <div className="mt-16 md:mt-24">
              <ScrollReveal>
                <h2 className="section-title text-xl md:text-2xl">You May Also Like</h2>
                <div className="section-divider" />
              </ScrollReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((rp, i) => (
                  <ScrollReveal key={rp.id} delay={i * 100}>
                    <Link to={`/products/${rp.id}`} className="product-card block">
                      <div className="aspect-square bg-muted image-reveal">
                        <img src={rp.image_url || "/placeholder.svg"} alt={rp.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-accent mb-1">{rp.category}</p>
                        <h3 className="font-heading font-bold text-foreground text-sm">{rp.name}</h3>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
