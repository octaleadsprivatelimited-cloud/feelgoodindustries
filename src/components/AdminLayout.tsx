import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { LayoutDashboard, Package, Image, FileText, Home, LogOut, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";
import SEOHead from "@/components/SEOHead";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/interiors", label: "Interiors", icon: Home },
  { to: "/admin/gallery", label: "Gallery", icon: Image },
  { to: "/admin/blog", label: "Blog", icon: FileText },
];

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const { signOut, user } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const adminSegment = useMemo(() => {
    const p = location.pathname;
    if (p === "/admin" || p === "/admin/") return "Dashboard";
    if (p.startsWith("/admin/products")) return "Products";
    if (p.startsWith("/admin/interiors")) return "Interiors";
    if (p.startsWith("/admin/gallery")) return "Gallery";
    if (p.startsWith("/admin/blog")) return "Blog";
    return "Admin";
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex bg-muted">
      <SEOHead
        title={`${adminSegment} | Admin | Feel Good Industries`}
        description="Feel Good Industries admin — manage products, interior projects, gallery images, and blog posts."
        keywords="admin"
        noIndex
      />
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-primary text-primary-foreground transform transition-transform lg:translate-x-0 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-primary-foreground/10">
          <Link to="/admin" className="font-heading text-lg font-extrabold uppercase">
            Feel Good<span className="text-accent">.</span> Admin
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                (link.to === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(link.to))
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/70 hover:bg-primary-foreground/10"
              }`}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-4 border-t border-primary-foreground/10">
          <p className="text-xs text-primary-foreground/50 mb-2 truncate">{user?.email}</p>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors w-full"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-background border-b flex items-center px-4 lg:px-8 gap-4">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          <h1 className="font-heading font-bold text-lg">Admin Panel</h1>
          <Link to="/" className="ml-auto text-sm text-muted-foreground hover:text-accent transition-colors">
            ← Back to Site
          </Link>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
