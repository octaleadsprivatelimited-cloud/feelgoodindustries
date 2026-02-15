import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { useImageUpload } from "@/hooks/useImageUpload";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Trash2, Eye, EyeOff, Upload, Pencil } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type GalleryImage = Tables<"gallery_images">;

const AdminGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [form, setForm] = useState({ title: "", description: "", category: "General", image_url: "" });
  const [loading, setLoading] = useState(false);
  const { uploadImage, uploading } = useImageUpload();
  const { toast } = useToast();

  const fetchImages = async () => {
    const { data } = await supabase.from("gallery_images").select("*").order("created_at", { ascending: false });
    setImages(data ?? []);
  };

  useEffect(() => { fetchImages(); }, []);

  const openNew = () => {
    setEditing(null);
    setForm({ title: "", description: "", category: "General", image_url: "" });
    setDialogOpen(true);
  };

  const openEdit = (img: GalleryImage) => {
    setEditing(img);
    setForm({ title: img.title ?? "", description: img.description ?? "", category: img.category ?? "General", image_url: img.image_url });
    setDialogOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadImage(file, "gallery");
    if (url) setForm((f) => ({ ...f, image_url: url }));
    else toast({ title: "Upload failed", variant: "destructive" });
  };

  const handleSave = async () => {
    if (!form.image_url) { toast({ title: "Image is required", variant: "destructive" }); return; }
    setLoading(true);

    const payload = { title: form.title, description: form.description, category: form.category, image_url: form.image_url };

    if (editing) {
      const { error } = await supabase.from("gallery_images").update(payload).eq("id", editing.id);
      if (error) toast({ title: "Update failed", variant: "destructive" });
      else toast({ title: "Image updated" });
    } else {
      const { error } = await supabase.from("gallery_images").insert(payload);
      if (error) toast({ title: "Create failed", variant: "destructive" });
      else toast({ title: "Image added" });
    }

    setLoading(false);
    setDialogOpen(false);
    fetchImages();
  };

  const toggleVisibility = async (img: GalleryImage) => {
    await supabase.from("gallery_images").update({ is_visible: !img.is_visible }).eq("id", img.id);
    fetchImages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this image?")) return;
    await supabase.from("gallery_images").delete().eq("id", id);
    toast({ title: "Image deleted" });
    fetchImages();
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold">Gallery</h2>
          <Button onClick={openNew} className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Plus size={16} /> Add Image
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="relative group rounded-lg overflow-hidden border bg-background">
              <img src={img.image_url} alt={img.title ?? ""} className="w-full aspect-square object-cover" />
              {!img.is_visible && (
                <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                  <span className="text-xs font-bold text-background bg-foreground/80 px-2 py-1 rounded">Hidden</span>
                </div>
              )}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100">
                <div className="flex gap-1">
                  <Button size="icon" variant="secondary" onClick={() => openEdit(img)}><Pencil size={14} /></Button>
                  <Button size="icon" variant="secondary" onClick={() => toggleVisibility(img)}>
                    {img.is_visible ? <EyeOff size={14} /> : <Eye size={14} />}
                  </Button>
                  <Button size="icon" variant="destructive" onClick={() => handleDelete(img.id)}><Trash2 size={14} /></Button>
                </div>
              </div>
              <div className="p-2">
                <p className="text-xs font-medium truncate">{img.title || "Untitled"}</p>
                <p className="text-[10px] text-muted-foreground">{img.category}</p>
              </div>
            </div>
          ))}
          {images.length === 0 && (
            <div className="col-span-full text-center py-16 text-muted-foreground">No gallery images yet</div>
          )}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Image" : "Add Image"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} placeholder="General" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Image</Label>
                <div className="flex items-center gap-3">
                  {form.image_url && <img src={form.image_url} alt="" className="w-16 h-16 rounded object-cover" />}
                  <label className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-md border text-sm hover:bg-muted transition-colors">
                    <Upload size={16} /> {uploading ? "Uploading..." : "Upload"}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                  </label>
                </div>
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

export default AdminGallery;
