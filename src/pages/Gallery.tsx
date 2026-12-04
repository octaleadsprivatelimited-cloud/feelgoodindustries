import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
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
  const [selectedClient, setSelectedClient] = useState<string>("All");
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; client: string } | null>(null);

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
      <section className="bg-primary text-primary-foreground py-10 md:py-14">
        <div className="container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 text-accent text-xs font-bold uppercase tracking-widest mb-3">
            600+ Commercial Projects
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black uppercase leading-tight mb-3">
            Project Gallery
          </h1>
          <p className="text-primary-foreground/75 max-w-xl mx-auto text-sm">
            Explore our completed modular furniture, workstations, lab furniture, and turnkey commercial interior installations across India.
          </p>
        </div>
      </section>

      {/* Featured Commercial Projects */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal className="text-center mb-8">
            <h2 className="section-title">Project Gallery</h2>
            <p className="section-subtitle">600+ successfully delivered commercial projects across India</p>
            <div className="section-divider" />
          </ScrollReveal>

          {(() => {
            const projects = [
              {
                client: "Yazaki",
                images: [
                  "/projects/slide11_1.jpg", "/projects/slide11_2.jpg", "/projects/slide11_3.jpg",
                  "/projects/slide11_4.jpg", "/projects/slide11_5.jpg", "/projects/slide11_6.jpg",
                  "/projects/slide12_1.jpg", "/projects/slide12_2.jpg", "/projects/slide12_3.jpg",
                  "/projects/slide12_4.jpg", "/projects/slide12_5.jpg",
                ],
              },
              {
                client: "Mas Fab Tech",
                images: [
                  "/projects/slide13_1.jpg", "/projects/slide13_2.jpg", "/projects/slide13_3.jpg",
                  "/projects/slide13_4.jpg", "/projects/slide13_5.jpg",
                ],
              },
              {
                client: "Microtech Hyderabad",
                images: [
                  "/projects/slide14_1.jpg", "/projects/slide14_2.jpg", "/projects/slide14_3.jpg",
                  "/projects/slide14_4.jpg", "/projects/slide14_5.jpg",
                ],
              },
              {
                client: "Cubix",
                images: [
                  "/projects/slide15_1.jpg", "/projects/slide15_2.jpg",
                  "/projects/slide15_3.jpg", "/projects/slide15_4.jpg",
                ],
              },
              {
                client: "Southern Interiors",
                images: [
                  "/projects/slide16_1.jpg", "/projects/slide16_2.jpg", "/projects/slide16_3.jpg",
                  "/projects/slide16_4.jpg", "/projects/slide16_5.jpg",
                ],
              },
              {
                client: "Sonata",
                images: ["/projects/slide17_1.jpg", "/projects/slide17_2.jpg", "/projects/slide17_3.jpg"],
              },
              {
                client: "Airbus",
                images: ["/projects/slide18_1.jpg", "/projects/slide18_2.jpg", "/projects/slide18_3.jpg"],
              },
              {
                client: "Ensura",
                images: [
                  "/projects/slide19_1.jpg", "/projects/slide19_2.jpg", "/projects/slide19_3.jpg",
                  "/projects/slide19_4.jpg", "/projects/slide19_5.jpg",
                ],
              },
              {
                client: "Virtusa",
                images: ["/projects/slide20_1.jpg", "/projects/slide20_2.jpg", "/projects/slide20_3.jpg"],
              },
              {
                client: "Gowra Palladium",
                images: [
                  "/projects/slide21_1.jpg", "/projects/slide21_2.jpg",
                  "/projects/slide21_3.jpg", "/projects/slide21_4.jpg",
                ],
              },
              {
                client: "Advance Tech",
                images: ["/projects/slide22_1.jpg", "/projects/slide22_2.jpg", "/projects/slide22_3.jpg"],
              },
              {
                client: "MD India Mumbai",
                images: ["/projects/slide23_1.jpg", "/projects/slide23_2.jpg", "/projects/slide23_3.jpg"],
              },
              {
                client: "Cyient DLM",
                images: ["/projects/slide24_1.jpg", "/projects/slide24_2.jpg", "/projects/slide24_3.jpg"],
              },
              {
                client: "Cyderes",
                images: [
                  "/projects/slide25_1.png", "/projects/slide25_2.jpg", "/projects/slide25_3.jpg",
                  "/projects/slide25_4.jpg", "/projects/slide25_5.jpg",
                ],
              },
            ];
            const filtered = selectedClient === "All" ? projects : projects.filter((p) => p.client === selectedClient);

            const allImages = projects.flatMap((p) =>
              p.images.map((src) => ({ src, client: p.client }))
            );

            return (
              <>
                {/* Wrapping Client Filter Pills (no scroll issue) */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {["All", ...projects.map((p) => p.client)].map((name) => (
                    <button
                      key={name}
                      onClick={() => setSelectedClient(name)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border ${
                        selectedClient === name
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-background text-foreground border-border hover:border-accent"
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>

                {/* All: unified grid without titles; Filtered: client section with title */}
                {selectedClient === "All" ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {allImages.map((item, idx) => (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            images: allImages.map((i) => i.src),
                            index: idx,
                            client: item.client,
                          })
                        }
                        className="image-reveal rounded-xl overflow-hidden border border-border bg-background aspect-[4/3] cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <img
                          src={item.src}
                          alt={`${item.client} project`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-8">
                    {filtered.map((project) => (
                      <div key={project.client} className="bg-background rounded-2xl p-5 md:p-6 border border-border shadow-sm space-y-4">
                        <div className="flex items-center justify-between border-b border-border pb-3">
                          <h3 className="font-heading font-extrabold text-lg md:text-xl uppercase tracking-wider text-foreground">
                            {project.client}
                          </h3>
                          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full">
                            {project.images.length} Photos
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                          {project.images.map((src, idx) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setLightbox({ images: project.images, index: idx, client: project.client })}
                              className="image-reveal rounded-xl overflow-hidden border border-border bg-secondary aspect-[4/3] cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
                            >
                              <img
                                src={src}
                                alt={`${project.client} project ${idx + 1}`}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            );
          })()}

          {/* Lightbox Modal */}
          {lightbox && (
            <div
              className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setLightbox(null)}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/20 text-primary-foreground flex items-center justify-center hover:bg-background/30"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length,
                  });
                }}
                className="absolute left-4 w-10 h-10 rounded-full bg-background/20 text-primary-foreground flex items-center justify-center hover:bg-background/30"
                aria-label="Previous"
              >
                <ChevronLeft size={22} />
              </button>
              <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
                <img
                  src={lightbox.images[lightbox.index]}
                  alt={`${lightbox.client} ${lightbox.index + 1}`}
                  className="max-h-[80vh] mx-auto rounded-xl object-contain"
                />
                <p className="text-primary-foreground text-sm font-bold uppercase tracking-wider mt-3">
                  {lightbox.client} — {lightbox.index + 1} / {lightbox.images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightbox({
                    ...lightbox,
                    index: (lightbox.index + 1) % lightbox.images.length,
                  });
                }}
                className="absolute right-4 w-10 h-10 rounded-full bg-background/20 text-primary-foreground flex items-center justify-center hover:bg-background/30"
                aria-label="Next"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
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
