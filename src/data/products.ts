export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  images: string[];
  status: "active" | "inactive";
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export const categories: Category[] = [
  { id: "1", name: "Living Room", slug: "living-room" },
  { id: "2", name: "Bedroom", slug: "bedroom" },
  { id: "3", name: "Dining", slug: "dining" },
  { id: "4", name: "Office", slug: "office" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Nordisk Sofa",
    description: "A beautifully crafted 3-seater sofa with solid oak legs and premium linen upholstery. Designed for comfort and durability, this piece brings warmth to any living space.",
    category: "Living Room",
    images: [],
    status: "active",
  },
  {
    id: "2",
    name: "Alma Dining Table",
    description: "Handcrafted from sustainable oak wood, this dining table seats six comfortably. Clean lines and a natural finish celebrate the beauty of Scandinavian design.",
    category: "Dining",
    images: [],
    status: "active",
  },
  {
    id: "3",
    name: "Sova Platform Bed",
    description: "Minimalist platform bed in natural oak with an integrated headboard. Low-profile design creates a serene, grounded sleeping environment.",
    category: "Bedroom",
    images: [],
    status: "active",
  },
  {
    id: "4",
    name: "Arbete Standing Desk",
    description: "Ergonomic standing desk with smooth height adjustment. Solid wood top with powder-coated steel frame for a clean, professional workspace.",
    category: "Office",
    images: [],
    status: "active",
  },
  {
    id: "5",
    name: "Ljus Floor Lamp",
    description: "Sculptural floor lamp with a warm brass finish and linen shade. Casts a soft, ambient glow perfect for reading corners and living spaces.",
    category: "Living Room",
    images: [],
    status: "active",
  },
  {
    id: "6",
    name: "Vila Armchair",
    description: "Generously proportioned armchair with deep cushioning and gentle curves. Upholstered in bouclé fabric for a tactile, inviting experience.",
    category: "Living Room",
    images: [],
    status: "active",
  },
  {
    id: "7",
    name: "Skog Bookshelf",
    description: "Open-concept bookshelf in solid walnut with asymmetric shelving. A statement piece that blends storage with artistic display.",
    category: "Office",
    images: [],
    status: "active",
  },
  {
    id: "8",
    name: "Middag Dining Chair",
    description: "Stackable dining chair with a sculpted wood seat and tapered legs. Lightweight yet sturdy, perfect for everyday use.",
    category: "Dining",
    images: [],
    status: "active",
  },
];
