import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-living-room.jpg";
import diningImg from "@/assets/collection-dining.jpg";
import bedroomImg from "@/assets/collection-bedroom.jpg";
import officeImg from "@/assets/collection-office.jpg";
import livingImg from "@/assets/collection-living.jpg";

const galleryImages = [
  { src: heroImg, alt: "Scandinavian living room setup" },
  { src: diningImg, alt: "Modern dining collection" },
  { src: bedroomImg, alt: "Minimalist bedroom design" },
  { src: officeImg, alt: "Home office workspace" },
  { src: livingImg, alt: "Showroom display" },
  { src: heroImg, alt: "Living room detail" },
];

const Gallery = () => {
  return (
    <Layout>
      <section className="section-padding pt-24">
        <div className="container-narrow">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground mb-4">
              Gallery
            </h1>
            <p className="text-muted-foreground max-w-lg">
              A glimpse into our showroom, projects, and the spaces we've helped transform.
            </p>
          </div>

          {/* Masonry-style grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="image-reveal break-inside-avoid rounded-sm overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
