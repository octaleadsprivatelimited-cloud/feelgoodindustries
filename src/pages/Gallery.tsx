import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { supabase } from "@/integrations/supabase/client";
import livingImg from "@/assets/collection-living.jpg?format=webp";

interface GalleryImage {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string;
  category: string | null;
}

const Gallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      const { data } = await supabase
        .from("gallery_images")
        .select("*")
        .eq("is_visible", true)
        .order("sort_order");
      setImages(data ?? []);
      setLoading(false);
    };
    fetchImages();
  }, []);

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
          {loading ? (
            <p className="text-center text-muted-foreground py-16">Loading gallery...</p>
          ) : images.length === 0 ? (
            <p className="text-center text-muted-foreground py-16">No gallery images yet. Check back soon!</p>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {images.map((img, i) => (
                <ScrollReveal key={img.id} delay={i * 60}>
                  <div className="image-reveal break-inside-avoid rounded-lg overflow-hidden border border-border">
                    <img src={img.image_url} alt={img.title || "Gallery image"} className="w-full object-cover" loading="lazy" />
                    {img.title && (
                      <div className="p-3">
                        <p className="text-sm font-medium text-foreground">{img.title}</p>
                        {img.description && <p className="text-xs text-muted-foreground mt-1">{img.description}</p>}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
