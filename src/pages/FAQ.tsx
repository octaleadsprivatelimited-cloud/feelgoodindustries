import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImg from "@/assets/collection-office.jpg?format=webp";

const faqSections = [
  {
    title: "Orders & Delivery",
    faqs: [
      { q: "How long does delivery take?", a: "Standard delivery takes 7-14 business days across India. For metro cities (Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Kolkata), we offer express delivery within 5-7 days. Custom orders may take 3-4 weeks." },
      { q: "Is delivery free?", a: "Yes! We offer free delivery across India on all orders. Our white-glove delivery service includes professional handling, placement in your room of choice, and basic assembly at no extra charge." },
      { q: "Do you deliver to my city?", a: "We deliver to all major cities and towns across India. For remote locations, delivery may take an additional 3-5 days. Contact us to confirm delivery availability and timeline for your area." },
      { q: "Can I track my order?", a: "Absolutely! Once your order ships, you'll receive an SMS and email with a tracking link. You can also check order status by contacting our support team at +91 99161 47031." },
    ],
  },
  {
    title: "Products & Quality",
    faqs: [
      { q: "What materials do you use?", a: "We use FSC-certified sustainable hardwoods including oak, walnut, and teak. Our upholstery fabrics are premium-grade linen, bouclé, and performance fabrics. All finishes are low-VOC and eco-friendly." },
      { q: "How do I care for my furniture?", a: "For wood surfaces, use a soft damp cloth for regular cleaning and apply wood polish every 6 months. For upholstered pieces, vacuum regularly and spot-clean with mild soap. We provide a detailed care guide with every purchase." },
      { q: "Are your products customizable?", a: "Yes! Many of our products can be customized in terms of fabric, finish, and dimensions. Contact our design team for custom options and pricing. Custom orders typically take 3-4 weeks." },
      { q: "What quality checks do you perform?", a: "Every piece goes through 47 quality checkpoints including structural integrity testing, finish inspection, fabric quality verification, and a final visual inspection before packaging." },
    ],
  },
  {
    title: "Warranty & Returns",
    faqs: [
      { q: "What does the 10-year warranty cover?", a: "Our warranty covers manufacturing defects in materials and workmanship, structural issues (joints, frames), mechanism failures (in adjustable pieces), and finish peeling or flaking under normal use. It does not cover normal wear, misuse, or accidental damage." },
      { q: "How do I initiate a return?", a: "You can return any product within 15 days of delivery. Simply contact us at support@feelgood.com or call +91 99161 47031. We'll arrange a free pickup and process your refund within 7-10 business days." },
      { q: "Can I exchange a product?", a: "Yes! Exchanges are free within 15 days. If the replacement is of higher value, you'll pay the difference. If lower, we'll refund the difference to your original payment method." },
    ],
  },
  {
    title: "Payment & Pricing",
    faqs: [
      { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, UPI, net banking, and popular wallets (Paytm, PhonePe, Google Pay). We also offer EMI options with 0% interest on select products through leading banks." },
      { q: "Do you offer bulk discounts?", a: "Yes! For orders of 3 or more pieces, we offer special project pricing. Interior designers, architects, and businesses can also avail our trade discount program. Contact us for a custom quote." },
      { q: "Do you offer design consultations?", a: "Absolutely! We offer free design consultations both in-store and virtually. Our interior design experts will help you choose pieces that fit your space, style, and budget perfectly." },
    ],
  },
];

const FAQ = () => {
  return (
    <Layout>
      <SEOHead
        title="FAQ | Feel Good Industries"
        description="Answers about delivery, warranty, returns, payments, product quality, and design consultations for Feel Good Industries furniture and interiors."
        keywords="furniture FAQ, delivery India, warranty, returns, payments, Feel Good Industries help"
        canonical="https://feelgoodindustries.in/faq"
      />
      {/* Hero */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Frequently asked questions" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <span className="inline-block bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Help Center
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase mb-4">
            Frequently Asked <span className="text-accent">Questions</span>
          </h1>
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Everything you need to know about our products, delivery, warranty, and more.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          {faqSections.map((section, si) => (
            <ScrollReveal key={section.title} delay={si * 100}>
              <div className="mb-10">
                <h2 className="text-lg md:text-xl font-heading font-bold text-foreground uppercase tracking-tight mb-4">
                  {section.title}
                </h2>
                <Accordion type="single" collapsible className="space-y-2">
                  {section.faqs.map((faq, fi) => (
                    <AccordionItem
                      key={fi}
                      value={`${si}-${fi}`}
                      className="bg-background border border-border rounded-lg px-5"
                    >
                      <AccordionTrigger className="text-sm font-semibold text-foreground hover:text-accent py-4">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <ScrollReveal>
            <div className="bg-primary rounded-2xl px-6 py-12 md:px-12 md:py-16 text-center">
              <h2 className="text-2xl md:text-3xl font-heading font-black text-primary-foreground uppercase mb-4">
                Still Have Questions?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto text-sm">
                Our support team is available Monday to Saturday, 9 AM to 7 PM IST. We'd love to help!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact" className="btn-primary text-xs">
                  Contact Us <ArrowRight size={14} />
                </Link>
                <a href="tel:+919916147031" className="btn-white text-xs">
                  Call +91 99161 47031
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
