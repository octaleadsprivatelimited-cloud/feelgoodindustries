import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "@/components/Layout";
import { products, categories } from "@/data/products";
import diningImg from "@/assets/collection-dining.jpg";
import bedroomImg from "@/assets/collection-bedroom.jpg";
import officeImg from "@/assets/collection-office.jpg";
import livingImg from "@/assets/collection-living.jpg";

const categoryImages: Record<string, string> = {
  "Living Room": livingImg,
  "Bedroom": bedroomImg,
  "Dining": diningImg,
  "Office": officeImg,
};

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";

  const filtered = useMemo(() => {
    if (activeCategory === "All") return products.filter((p) => p.status === "active");
    return products.filter((p) => p.status === "active" && p.category === activeCategory);
  }, [activeCategory]);

  const allCategories = ["All", ...categories.map((c) => c.name)];

  return (
    <Layout>
      <section className="section-padding pt-24">
        <div className="container-narrow">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground mb-4">
              Our Products
            </h1>
            <p className="text-muted-foreground max-w-lg">
              Each piece is designed with intention — where form meets function in perfect harmony.
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (cat === "All") {
                    setSearchParams({});
                  } else {
                    setSearchParams({ category: cat });
                  }
                }}
                className={`px-5 py-2 text-sm font-medium rounded-sm transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="group hover-lift"
              >
                <div className="image-reveal aspect-[4/5] rounded-sm overflow-hidden mb-4 bg-secondary">
                  <img
                    src={categoryImages[product.category] || livingImg}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="text-xs font-medium uppercase tracking-wider text-accent">
                  {product.category}
                </span>
                <h3 className="text-lg font-display font-semibold text-foreground mt-1 group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-20">No products found in this category.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Products;
