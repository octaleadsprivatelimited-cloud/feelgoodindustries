import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { products } from "@/data/products";
import diningImg from "@/assets/collection-dining.jpg";
import bedroomImg from "@/assets/collection-bedroom.jpg";
import officeImg from "@/assets/collection-office.jpg";
import livingImg from "@/assets/collection-living.jpg";
import { ArrowLeft } from "lucide-react";

const categoryImages: Record<string, string> = {
  "Living Room": livingImg,
  Bedroom: bedroomImg,
  Dining: diningImg,
  Office: officeImg,
};

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <Layout>
        <section className="section-padding pt-24 text-center">
          <h1 className="text-2xl font-display text-foreground">Product not found</h1>
          <Link to="/products" className="text-accent mt-4 inline-block text-sm">
            ← Back to Products
          </Link>
        </section>
      </Layout>
    );
  }

  const image = categoryImages[product.category] || livingImg;

  return (
    <Layout>
      <section className="section-padding pt-24">
        <div className="container-narrow">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="image-reveal aspect-square rounded-sm overflow-hidden bg-secondary">
              <img src={image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-6">
                {product.name}
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>
              <Link
                to="/contact"
                className="self-start inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-wide rounded-sm hover:opacity-90 transition-opacity"
              >
                Inquire About This Product
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductDetail;
