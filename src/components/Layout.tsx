import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { Menu, X, Phone, MapPin, Truck, ShieldCheck, RotateCcw, Award, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import footerBg from "@/assets/footer-bg.jpg";
import WhatsAppButton from "./WhatsAppButton";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Products" },
  {
    to: "/residential",
    label: "Residential Interiors",
    children: [
      { to: "/residential/kitchen", label: "Kitchen" },
      { to: "/residential/wardrobes", label: "Wardrobes" },
      { to: "/residential/beds", label: "Beds" },
      { to: "/residential/premium-sofa", label: "Premium Sofa" },
      { to: "/residential/turnkey-interiors", label: "Turnkey Interiors" },
    ],
  },
  {
    to: "/commercial",
    label: "Commercial Interiors",
    children: [
      { to: "/commercial/workstations", label: "Workstations" },
      { to: "/commercial/chairs", label: "Chairs" },
      { to: "/commercial/demountable-partitions", label: "Demountable Partitions" },
      { to: "/commercial/ergonomic-products", label: "Ergonomic Products" },
    ],
  },
  { to: "/gallery", label: "Gallery" },
];

type NavItem = (typeof navLinks)[number];

const DropdownNav = ({ link, pathname }: { link: NavItem; pathname: string }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, []);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  const isActive = pathname === link.to || pathname.startsWith(link.to + "/");

  return (
    <li ref={ref} className="relative" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <Link
        to={link.to}
        className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-accent inline-flex items-center gap-1 ${
          isActive ? "text-accent" : "text-foreground"
        }`}
      >
        {link.label}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </Link>
      {open && link.children && (
        <div className="absolute top-full left-0 pt-2 z-[60]">
          <div className="bg-background border border-border rounded-lg shadow-lg py-2 min-w-[220px]">
            {link.children.map((child) => (
              <Link
                key={child.to}
                to={child.to}
                className={`block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent/10 hover:text-accent ${
                  pathname === child.to ? "text-accent bg-accent/5" : "text-foreground"
                }`}
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </li>
  );
};

const MobileDropdown = ({ link, pathname, onClose }: { link: NavItem; pathname: string; onClose: () => void }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <li>
      <div className="flex items-center">
        <Link
          to={link.to}
          className={`flex-1 py-3 px-3 text-sm font-semibold uppercase tracking-wider rounded-md ${
            pathname === link.to || pathname.startsWith(link.to + "/")
              ? "text-accent bg-accent/5"
              : "text-foreground hover:bg-muted"
          }`}
          onClick={onClose}
        >
          {link.label}
        </Link>
        {link.children && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-3 text-muted-foreground hover:text-accent transition-colors"
          >
            <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {expanded && link.children && (
        <ul className="ml-4 mb-2 border-l border-border">
          {link.children.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                className={`block py-2.5 px-4 text-sm font-medium rounded-md ${
                  pathname === child.to ? "text-accent bg-accent/5" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                onClick={onClose}
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

const FooterCollapsible = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      {/* Desktop: always visible */}
      <div className="hidden md:block">
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4">{title}</h4>
        {children}
      </div>
      {/* Mobile: collapsible */}
      <div className="md:hidden border-b border-primary-foreground/10 pb-3">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-between w-full py-2 text-sm font-bold uppercase tracking-wider"
        >
          {title}
          <ChevronRight size={16} className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`} />
        </button>
        <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground overflow-hidden">
        <div className="flex items-center justify-center h-10 text-xs md:text-sm font-medium tracking-wide gap-2">
          <Phone size={14} />
          <a href="tel:+919916147031" className="hover:text-accent transition-colors">+91 99161 47031</a>
          <span className="mx-2 opacity-30">|</span>
          <MapPin size={14} className="hidden sm:inline" />
          <span className="hidden sm:inline">Bengaluru, India</span>
          <span className="mx-2 opacity-30 hidden sm:inline">|</span>
          <span className="hidden md:inline-flex items-center gap-1">
            <span>✉</span>
            <a href="mailto:sales@feelgoodindustries.in" className="hover:text-accent transition-colors">sales@feelgoodindustries.in</a>
          </span>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
        <nav className="container-wide flex items-center justify-between h-16 px-4 md:px-8 lg:px-16">
          <Link to="/" className="flex items-center">
            <img src="/logo.png" alt="Feel Good Industries" className="h-10 md:h-12 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <DropdownNav key={link.to} link={link} pathname={location.pathname} />
              ) : (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-accent ${
                      location.pathname === link.to ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+919916147031" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors">
              <Phone size={16} />
              <span>Call Us</span>
            </a>
            <Link to="/contact" className="btn-primary text-xs py-2.5 px-5">
              Get Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="lg:hidden fixed inset-0 top-[calc(2.5rem+4rem)] bg-foreground/50 backdrop-blur-sm z-40"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="lg:hidden absolute left-0 right-0 top-full bg-background/95 backdrop-blur-md border-t shadow-lg overflow-hidden z-50"
              >
                <motion.ul
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {},
                  }}
                  className="flex flex-col px-4 py-4 gap-1"
                >
                  {navLinks.map((link) =>
                    link.children ? (
                      <motion.div key={link.to} variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}>
                        <MobileDropdown link={link} pathname={location.pathname} onClose={() => setMobileOpen(false)} />
                      </motion.div>
                    ) : (
                      <motion.li key={link.to} variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}>
                        <Link
                          to={link.to}
                          className={`block py-3 px-3 text-sm font-semibold uppercase tracking-wider rounded-md ${
                            location.pathname === link.to
                              ? "text-accent bg-accent/5"
                              : "text-foreground hover:bg-muted"
                          }`}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    )
                  )}
                  <motion.li className="pt-2" variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}>
                    <Link
                      to="/contact"
                      className="btn-primary w-full text-center text-xs py-3"
                      onClick={() => setMobileOpen(false)}
                    >
                      Get Quote
                    </Link>
                  </motion.li>
                </motion.ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Main content */}
      <main className="flex-1">{children}</main>
      <WhatsAppButton />

      {/* Trust Strip */}
      <section className="bg-background border-t border-border">
        <div className="container-wide px-4 md:px-8 lg:px-16 py-8 md:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { icon: Truck, label: "Free Delivery", sub: "Pan India" },
              { icon: ShieldCheck, label: "10-Year Warranty", sub: "On All Products" },
              { icon: RotateCcw, label: "Easy Returns", sub: "15-Day Policy" },
              { icon: Award, label: "Premium Quality", sub: "Handcrafted" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3.5 p-4 sm:p-5 rounded-2xl bg-secondary border border-border hover:border-accent transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <item.icon size={22} />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-heading font-extrabold text-foreground uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground relative overflow-hidden" style={{ backgroundImage: `url(${footerBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-primary/90" />
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-accent -translate-x-1/4 translate-y-1/4" />
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 border border-primary-foreground/20 rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 border border-primary-foreground/10 rounded-full" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative z-10 container-wide px-4 md:px-8 lg:px-16 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <Link to="/" className="inline-block bg-white/95 px-3 py-1.5 rounded-lg mb-4">
                <img src="/logo.png" alt="Feel Good Industries" className="h-10 w-auto object-contain" />
              </Link>
              <p className="text-sm opacity-75 leading-relaxed mb-4">
                Premium handcrafted furniture & complete interior design solutions. Making every space feel extraordinary.
              </p>
            </div>

            {/* Quick Links - collapsible on mobile */}
            <FooterCollapsible title="Quick Links">
              <ul className="space-y-2.5">
                {navLinks
                  .filter((link) => link.to !== "/")
                  .map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-sm opacity-75 hover:opacity-100 hover:text-accent transition-all">
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </FooterCollapsible>

            {/* Services - collapsible on mobile */}
            <FooterCollapsible title="Services">
              <ul className="space-y-2.5">
                {["Living Room", "Bedroom", "Dining", "Office"].map((cat) => (
                  <li key={cat}>
                    <Link to={`/products?category=${encodeURIComponent(cat)}`} className="text-sm opacity-75 hover:opacity-100 hover:text-accent transition-all">
                      {cat} Furniture
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/residential" className="text-sm opacity-75 hover:opacity-100 hover:text-accent transition-all">
                    Interior Design
                  </Link>
                </li>
              </ul>
            </FooterCollapsible>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Contact Info</h4>
              <div className="space-y-3 text-sm opacity-75">
                <div className="flex gap-3">
                  <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                  <p>Doddanna Industrial Estate, Peenya 2nd Stage, Bengaluru – 560091</p>
                </div>
                <div className="flex gap-3">
                  <Phone size={16} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <p>+91 76187 17131</p>
                    <p>+91 99161 47031</p>
                  </div>
                </div>
                <p className="text-xs opacity-60 mt-2">GST: 29AAGFF7784AIZB</p>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-center md:gap-4 gap-1 text-center">
            <p className="text-xs opacity-75">© {new Date().getFullYear()} Feel Good Industries. All rights reserved.</p>
            <span className="hidden md:inline text-xs opacity-40">•</span>
            <p className="text-xs opacity-75">Developed by <a href="https://www.octaleads.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:opacity-100 transition-all underline underline-offset-2">Octaleads Pvt Ltd</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
