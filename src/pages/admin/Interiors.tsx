import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { useImageUpload } from "@/hooks/useImageUpload";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Upload } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type InteriorProject = Tables<"interior_projects">;

const projectCategories = ["Residential", "Commercial", "Hospitality", "Retail"];
const serviceTypes = ["Full Home Interior", "Room Makeover", "Commercial Interior", "Consultation & Planning"];

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  content: "",
  category: "Residential",
  service_type: "Full Home Interior",
  location: "",
  client_name: "",
  project_area: "",
  duration: "",
  budget_range: "",
  status: "active",
  is_featured: false,
  before_image_url: "",
  after_image_url: "",
  image_url: "",
};

const AdminInteriors = () => {
  const [projects, setProjects] = useState<InteriorProject[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<InteriorProject | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const { uploadImage, uploading } = useImageUpload();
  const { toast } = useToast();

  const fetchProjects = async () => {
    const { data } = await supabase.from("interior_projects").select("*").order("created_at", { ascending: false });
    setProjects(data ?? []);
  };

  useEffect(() => { fetchProjects(); }, []);

  const generateSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const openNew = () => {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (p: InteriorProject) => {
    setEditing(p);
    setForm({
      title: p.title,
      slug: p.slug,
      description: p.description ?? "",
      content: p.content ?? "",
      category: p.category,
      service_type: p.service_type,
      location: p.location ?? "",
      client_name: p.client_name ?? "",
      project_area: p.project_area ?? "",
      duration: p.duration ?? "",
      budget_range: p.budget_range ?? "",
      status: p.status,
      is_featured: p.is_featured ?? false,
      before_image_url: p.before_image_url ?? "",
      after_image_url: p.after_image_url ?? "",
      image_url: p.image_url ?? "",
    });
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "image_url" | "before_image_url" | "after_image_url") => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file, "interiors");
    if (url) setForm((f) => ({ ...f, [field]: url }));
    else toast({ title: "Upload failed", variant: "destructive" });
  };

  const handleSave = async () => {
    if (!form.title.trim()) { toast({ title: "Title is required", variant: "destructive" }); return; }
    setLoading(true);

    const slug = form.slug || generateSlug(form.title);
    const payload = {
      title: form.title,
      slug,
      description: form.description,
      content: form.content,
      category: form.category,
      service_type: form.service_type,
      location: form.location,
      client_name: form.client_name,
      project_area: form.project_area,
      duration: form.duration,
      budget_range: form.budget_range,
      status: form.status,
      is_featured: form.is_featured,
      before_image_url: form.before_image_url,
      after_image_url: form.after_image_url,
      image_url: form.image_url,
    };

    if (editing) {
      const { error } = await supabase.from("interior_projects").update(payload).eq("id", editing.id);
      if (error) toast({ title: "Update failed", description: error.message, variant: "destructive" });
      else toast({ title: "Project updated" });
    } else {
      const { error } = await supabase.from("interior_projects").insert(payload);
      if (error) toast({ title: "Create failed", description: error.message, variant: "destructive" });
      else toast({ title: "Project created" });
    }

    setLoading(false);
    setDialogOpen(false);
    fetchProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const { error } = await supabase.from("interior_projects").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", variant: "destructive" });
    else { toast({ title: "Project deleted" }); fetchProjects(); }
  };

  const ImageUploadField = ({ label, field, value }: { label: string; field: "image_url" | "before_image_url" | "after_image_url"; value: string }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex items-center gap-3">
        {value && <img src={value} alt="" className="w-16 h-16 rounded object-cover" />}
        <label className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-md border text-sm hover:bg-muted transition-colors">
          <Upload size={16} /> {uploading ? "Uploading..." : "Upload"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, field)} disabled={uploading} />
        </label>
      </div>
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold">Interior Projects</h2>
          <Button onClick={openNew} className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus size={16} /> Add Project
          </Button>
        </div>

        <div className="bg-background rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead className="hidden md:table-cell">Service</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
                <TableHead className="hidden md:table-cell">Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.title} className="w-12 h-12 rounded object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded bg-muted" />
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell className="hidden md:table-cell">{p.category}</TableCell>
                  <TableCell className="hidden md:table-cell text-xs">{p.service_type}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${
                      p.status === "active" ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"
                    }`}>
                      {p.status}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{p.is_featured ? "⭐" : "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(p)}><Pencil size={16} /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)} className="text-destructive"><Trash2 size={16} /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {projects.length === 0 && (
                <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No interior projects yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Project" : "New Interior Project"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={form.title} onChange={(e) => {
                    const title = e.target.value;
                    setForm((f) => ({ ...f, title, slug: editing ? f.slug : generateSlug(title) }));
                  }} />
                </div>
                <div className="space-y-2">
                  <Label>Slug</Label>
                  <Input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Short Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} />
              </div>
              <div className="space-y-2">
                <Label>Full Case Study Content</Label>
                <Textarea value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={5} placeholder="Detailed project story, process, challenges, results..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {projectCategories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Service Type</Label>
                  <Select value={form.service_type} onValueChange={(v) => setForm((f) => ({ ...f, service_type: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {serviceTypes.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} placeholder="e.g. Bengaluru" />
                </div>
                <div className="space-y-2">
                  <Label>Client Name (optional)</Label>
                  <Input value={form.client_name} onChange={(e) => setForm((f) => ({ ...f, client_name: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Area</Label>
                  <Input value={form.project_area} onChange={(e) => setForm((f) => ({ ...f, project_area: e.target.value }))} placeholder="e.g. 2500 sq ft" />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input value={form.duration} onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))} placeholder="e.g. 3 months" />
                </div>
                <div className="space-y-2">
                  <Label>Budget Range</Label>
                  <Input value={form.budget_range} onChange={(e) => setForm((f) => ({ ...f, budget_range: e.target.value }))} placeholder="e.g. ₹15-25 Lakhs" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={form.status} onValueChange={(v) => setForm((f) => ({ ...f, status: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-3 pt-6">
                  <Switch checked={form.is_featured} onCheckedChange={(v) => setForm((f) => ({ ...f, is_featured: v }))} />
                  <Label>Featured Project</Label>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ImageUploadField label="Main Image" field="image_url" value={form.image_url} />
                <ImageUploadField label="Before Image" field="before_image_url" value={form.before_image_url} />
                <ImageUploadField label="After Image" field="after_image_url" value={form.after_image_url} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleSave} disabled={loading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {loading ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminInteriors;
