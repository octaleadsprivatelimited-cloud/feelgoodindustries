import { useState } from "react";
import Layout from "@/components/Layout";
import { MapPin, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate submission
    setTimeout(() => {
      toast({ title: "Message sent!", description: "We'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
      setSending(false);
    }, 1000);
  };

  return (
    <Layout>
      <section className="section-padding pt-24">
        <div className="container-narrow">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-muted-foreground max-w-lg">
              Have a question or want to discuss a project? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-sm border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-sm border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary text-secondary-foreground rounded-sm border border-border focus:outline-none focus:ring-2 focus:ring-accent text-sm resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="bg-primary text-primary-foreground px-8 py-3.5 text-sm font-semibold tracking-wide rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>

            {/* Info */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Address</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    No.6/467, Srigandhika Kavalu<br />
                    Near Markandeshwara Temple, Vishwaneedam Post<br />
                    Hegganahalli, Bengaluru (Bangalore) Urban<br />
                    Karnataka – 560091
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail size={20} className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <p className="text-sm text-muted-foreground">info@feelgoodindustries.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone size={20} className="text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">GST Number</h3>
                  <p className="text-sm text-muted-foreground">29AAGFF7784AIZB</p>
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-sm overflow-hidden mt-6">
                <iframe
                  title="Feel Good Industries Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3!2d77.5!3d13.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAyJzAwLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
