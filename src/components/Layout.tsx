import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b">
        <nav className="container-narrow flex items-center justify-between h-16 px-6 md:px-12 lg:px-20">
          <Link to="/" className="font-display text-xl font-semibold tracking-tight text-foreground">
            Feel Good Industries
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`text-sm font-medium tracking-wide transition-colors hover:text-accent ${
                    location.pathname === link.to ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden bg-background border-b">
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-sm font-medium tracking-wide ${
                      location.pathname === link.to ? "text-accent" : "text-muted-foreground"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="container-narrow section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-display text-lg font-semibold mb-4">Feel Good Industries</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Crafting timeless furniture that brings warmth and beauty to every home. Designed in India, inspired by the world.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">Contact</h4>
              <p className="text-sm opacity-80 leading-relaxed">
                No.6/467, Srigandhika Kavalu<br />
                Near Markandeshwara Temple<br />
                Hegganahalli, Bengaluru – 560091
              </p>
              <p className="text-sm opacity-60 mt-3">GST: 29AAGFF7784AIZB</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
            <p className="text-xs opacity-50">© {new Date().getFullYear()} Feel Good Industries. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
