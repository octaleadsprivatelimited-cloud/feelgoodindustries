import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Image, Eye, Home } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const [counts, setCounts] = useState({ products: 0, gallery: 0, active: 0, interiors: 0 });

  useEffect(() => {
    const load = async () => {
      const [p, g, i] = await Promise.all([
        supabase.from("products").select("id, status"),
        supabase.from("gallery_images").select("id"),
        supabase.from("interior_projects").select("id"),
      ]);
      setCounts({
        products: p.data?.length ?? 0,
        active: p.data?.filter((x) => x.status === "active").length ?? 0,
        gallery: g.data?.length ?? 0,
        interiors: i.data?.length ?? 0,
      });
    };
    load();
  }, []);

  const stats = [
    { label: "Total Products", value: counts.products, icon: Package, color: "text-accent" },
    { label: "Active Products", value: counts.active, icon: Eye, color: "text-green-500" },
    { label: "Interior Projects", value: counts.interiors, icon: Home, color: "text-orange-500" },
    { label: "Gallery Images", value: counts.gallery, icon: Image, color: "text-blue-500" },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h2 className="font-heading text-2xl font-bold">Dashboard</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{s.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
