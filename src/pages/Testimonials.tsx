import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { Star, Quote, ThumbsUp, Award, Users } from "lucide-react";
import heroImg from "@/assets/lifestyle-dining.jpg?format=webp";

const testimonials = [
  { name: "Priya Sharma", city: "Mumbai", text: "The quality is absolutely world-class. Our Nordisk sofa has been the centerpiece of our living room for 3 years and still looks brand new. The craftsmanship is evident in every stitch.", rating: 5, product: "Nordisk 3-Seater Sofa" },
  { name: "Rajesh Kumar", city: "Delhi", text: "Fantastic craftsmanship! The Alma dining table is stunning. Every guest compliments it. Worth every rupee. The delivery team was also very professional.", rating: 5, product: "Alma Dining Table Set" },
  { name: "Ananya Patel", city: "Bengaluru", text: "Feel Good Industries transformed our home. The design consultation was exceptional and delivery was on time. We couldn't be happier with our bedroom set.", rating: 5, product: "Sova Platform Bed" },
  { name: "Vikram Reddy", city: "Hyderabad", text: "I ordered the standing desk for my home office and it's been a game changer. The height adjustment is smooth, the build quality is superb. Highly recommend!", rating: 5, product: "Arbete Standing Desk" },
  { name: "Meera Joshi", city: "Pune", text: "We furnished our entire apartment with Feel Good pieces. The consistency in quality across all items is remarkable. Their team helped us plan the entire layout.", rating: 5, product: "Full Home Package" },
  { name: "Arjun Singh", city: "Chandigarh", text: "The Vila armchair is the most comfortable chair I've ever owned. The bouclé fabric is luxurious and the design fits perfectly in our modern living room.", rating: 5, product: "Vila Accent Armchair" },
  { name: "Kavitha Nair", city: "Kochi", text: "Exceptional service from start to finish. The bookshelf we ordered arrived perfectly packed and the assembly team was courteous. A beautiful piece of furniture.", rating: 4, product: "Skog Bookshelf" },
  { name: "Deepak Malhotra", city: "Jaipur", text: "We've been customers for 5 years now. Every piece we've bought has stood the test of time. The warranty support is also excellent. True to their word.", rating: 5, product: "Multiple Products" },
  { name: "Sunita Gupta", city: "Lucknow", text: "The dining chairs are not only beautiful but incredibly comfortable for long dinners. My family loves gathering around our new dining set every evening.", rating: 5, product: "Middag Dining Chair" },
];

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Customers" },
  { icon: Star, value: "4.9/5", label: "Average Rating" },
  { icon: ThumbsUp, value: "98%", label: "Recommend Us" },
  { icon: Award, value: "15+", label: "Design Awards" },
];

const Testimonials = () => {
  return (
    <Layout>
      <SEOHead
        title="Customer Testimonials | Feel Good Industries"
        description="Read reviews from homeowners across India — sofas, dining tables, beds, and office furniture from Feel Good Industries. Ratings, stories, and product highlights."
        keywords="Feel Good Industries reviews, customer testimonials, furniture reviews India, sofa reviews, office chair reviews"
        canonical="https://feelgoodindustries.in/testimonials"
      />
      {/* Hero */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Customer testimonials" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Customer Stories
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase mb-4">
            Loved by <span className="text-accent">Thousands</span>
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Don't just take our word for it — hear from homeowners across India who transformed their spaces with Feel Good furniture.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary py-10">
        <div className="container-wide px-4 md:px-8 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 100}>
                <div className="flex flex-col items-center text-center gap-2">
                  <s.icon size={28} className="text-accent" />
                  <p className="text-2xl md:text-3xl font-heading font-black text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-wide">
          <ScrollReveal>
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="section-divider" />
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="bg-background rounded-lg p-6 md:p-8 border border-border h-full flex flex-col hover:shadow-lg transition-shadow">
                  <Quote size={24} className="text-accent/30 mb-4" />
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-accent text-accent" />
                    ))}
                    {Array.from({ length: 5 - t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="text-border" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">"{t.text}"</p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-bold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.city}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-accent mt-1">{t.product}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 text-center">
              <h2 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground uppercase mb-4">
                Join Our Happy Family
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto text-sm">
                Experience the Feel Good difference. Visit our showroom or get a free consultation today.
              </p>
              <a href="/contact" className="btn-primary">Get Free Consultation</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
