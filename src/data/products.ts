import productSofa from "@/assets/product-sofa.jpg?format=webp";
import productDiningTable from "@/assets/product-dining-table.jpg?format=webp";
import productDesk from "@/assets/product-desk.jpg?format=webp";
import productBookshelf from "@/assets/product-bookshelf.jpg?format=webp";
import productArmchair from "@/assets/product-armchair.jpg?format=webp";
import livingImg from "@/assets/collection-living.jpg?format=webp";
import bedroomImg from "@/assets/collection-bedroom.jpg?format=webp";
import diningImg from "@/assets/collection-dining.jpg?format=webp";
import officeImg from "@/assets/collection-office.jpg?format=webp";

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  status: "active" | "inactive";
  tag?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export const categories: Category[] = [
  { id: "1", name: "Living Room", slug: "living-room", image: livingImg },
  { id: "2", name: "Bedroom", slug: "bedroom", image: bedroomImg },
  { id: "3", name: "Dining", slug: "dining", image: diningImg },
  { id: "4", name: "Office", slug: "office", image: officeImg },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Nordisk 3-Seater Sofa",
    description: "Beautifully crafted 3-seater with solid oak legs and premium linen upholstery. Designed for ultimate comfort and durability.",
    category: "Living Room",
    image: productSofa,
    status: "active",
    tag: "Bestseller",
  },
  {
    id: "2",
    name: "Alma Dining Table Set",
    description: "Handcrafted from sustainable oak wood. Seats six comfortably with clean Scandinavian lines and a natural finish.",
    category: "Dining",
    image: productDiningTable,
    status: "active",
    tag: "New Arrival",
  },
  {
    id: "3",
    name: "Sova Platform Bed",
    description: "Minimalist platform bed in natural oak with integrated headboard. Low-profile design for a serene sleeping environment.",
    category: "Bedroom",
    image: bedroomImg,
    status: "active",
  },
  {
    id: "4",
    name: "Arbete Standing Desk",
    description: "Ergonomic standing desk with smooth height adjustment. Solid wood top with powder-coated steel frame.",
    category: "Office",
    image: productDesk,
    status: "active",
    tag: "Popular",
  },
  {
    id: "5",
    name: "Vila Accent Armchair",
    description: "Generously proportioned armchair with deep cushioning and gentle curves. Upholstered in premium bouclé fabric.",
    category: "Living Room",
    image: productArmchair,
    status: "active",
    tag: "New Arrival",
  },
  {
    id: "6",
    name: "Skog Bookshelf",
    description: "Open-concept bookshelf in solid walnut with asymmetric shelving. A statement piece for storage and display.",
    category: "Office",
    image: productBookshelf,
    status: "active",
  },
  {
    id: "7",
    name: "Middag Dining Chair",
    description: "Sculpted wood dining chair with tapered legs. Lightweight yet sturdy, perfect for everyday use.",
    category: "Dining",
    image: diningImg,
    status: "active",
  },
  {
    id: "8",
    name: "Ljus Floor Lamp",
    description: "Sculptural floor lamp with warm brass finish and linen shade. Perfect ambient lighting for any living space.",
    category: "Living Room",
    image: livingImg,
    status: "active",
  },
];
