import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import heroImg from "@/assets/hero-main.jpg?format=webp";
import diningImg from "@/assets/collection-dining.jpg?format=webp";
import bedroomImg from "@/assets/collection-bedroom.jpg?format=webp";
import officeImg from "@/assets/collection-office.jpg?format=webp";
import livingImg from "@/assets/collection-living.jpg?format=webp";
import lifestyleDining from "@/assets/lifestyle-dining.jpg?format=webp";
import lifestyleBedroom from "@/assets/lifestyle-bedroom.jpg?format=webp";
import craftsmanshipImg from "@/assets/craftsmanship-detail.jpg?format=webp";
import productSofa from "@/assets/product-sofa.jpg?format=webp";
import productArmchair from "@/assets/product-armchair.jpg?format=webp";

const galleryImages = [
  { src: heroImg, alt: "Scandinavian living room" },
  { src: productSofa, alt: "Nordisk sofa product shot" },
  { src: diningImg, alt: "Dining collection" },
  { src: lifestyleDining, alt: "Lifestyle dining room" },
  { src: bedroomImg, alt: "Bedroom design" },
  { src: productArmchair, alt: "Vila armchair" },
  { src: officeImg, alt: "Home office workspace" },
  { src: craftsmanshipImg, alt: "Craftsmanship detail" },
  { src: livingImg, alt: "Showroom display" },
  { src: lifestyleBedroom, alt: "Serene bedroom" },
];

const Gallery = () => {
  return (
    <Layout>
      <SEOHead
        title="Gallery | Feel Good Industries"
        description="Browse our gallery of executive chairs, commercial interiors, residential projects, and workspace solutions by Feel Good Industries."
        keywords="furniture gallery, interior design gallery, office chair showcase, Feel Good Industries"
        canonical="https://feelgoodindustries.in/gallery"
      />
      {/* Header */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={livingImg} alt="Gallery of our work" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">Gallery</h1>
          <p className="text-primary-foreground/70 mt-3 max-w-lg mx-auto text-sm">
            A glimpse into our showroom, projects, and the spaces we've helped transform.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div className="image-reveal break-inside-avoid rounded-lg overflow-hidden border border-border">
                  <img src={img.src} alt={img.alt} className="w-full object-cover" loading="lazy" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
