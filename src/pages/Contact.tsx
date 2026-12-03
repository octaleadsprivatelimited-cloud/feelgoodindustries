import { useState } from "react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { ScrollReveal } from "@/hooks/useScrollAnimation";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImg from "@/assets/craftsmanship-detail.jpg?format=webp";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
      setForm({ name: "", email: "", phone: "", message: "" });
      setSending(false);
    }, 1000);
  };

  return (
    <Layout>
      <SEOHead
        title="Contact Us | Feel Good Industries"
        description="Get in touch with Feel Good Industries for executive chairs, office seating, commercial interiors, and free design consultations across India."
        keywords="contact Feel Good Industries, office furniture enquiry, interior design consultation, Bengaluru"
        canonical="https://feelgoodindustries.in/contact"
      />
      {/* Header */}
      <section className="relative min-h-[300px] md:min-h-[380px] flex items-center overflow-hidden">
        <img src={heroImg} alt="Contact us" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-black text-primary-foreground uppercase">Contact Us</h1>
          <p className="text-primary-foreground/70 mt-3 max-w-lg mx-auto text-sm">
            Have a question or want to discuss a project? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Form */}
            <ScrollReveal direction="left" className="lg:col-span-3">
              <h2 className="font-heading font-bold text-foreground text-xl uppercase mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Full Name</label>
                    <input type="text" required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Phone</label>
                    <input type="tel" maxLength={15} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm" placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Email</label>
                  <input type="email" required maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">Message</label>
                  <textarea required maxLength={1000} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-md border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm resize-none" placeholder="Tell us about your project or inquiry..." />
                </div>
                <button type="submit" disabled={sending} className="btn-primary w-full md:w-auto disabled:opacity-50">
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </ScrollReveal>

            {/* Info */}
            <ScrollReveal direction="right" className="lg:col-span-2">
              <div className="space-y-6">
                <h2 className="font-heading font-bold text-foreground text-xl uppercase mb-6">Get In Touch</h2>
                {[
                  { icon: MapPin, title: "Visit Us", lines: ["Doddanna Industrial Estate", "Peenya 2nd Stage", "Bengaluru – 560091"] },
                  { icon: Phone, title: "Call Us", lines: ["+91 76187 17131", "+91 99161 47031"] },
                  { icon: Mail, title: "Email Us", lines: ["sales@feelgoodindustries.in", "kiran@feelgoodindustries.in"] },
                  { icon: Clock, title: "Business Hours", lines: ["Mon – Sat: 10:00 AM – 7:00 PM", "Sunday: By Appointment"] },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 p-4 bg-secondary rounded-lg">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-accent" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground mb-1">{item.title}</h3>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-xs text-muted-foreground">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="text-xs text-muted-foreground px-4">GST: 29AAGFF7784AIZB</p>

                <div className="rounded-lg overflow-hidden">
                  <iframe
                    title="Feel Good Industries Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3!2d77.5!3d13.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzAwLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                    width="100%" height="200" style={{ border: 0 }} allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
