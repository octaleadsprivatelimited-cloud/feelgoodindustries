import workstationsImg from "@/assets/commercial-workstations.jpg?format=webp";
import chairsImg from "@/assets/commercial-chairs.jpg?format=webp";
import partitionsImg from "@/assets/commercial-partitions.jpg?format=webp";
import ergonomicImg from "@/assets/commercial-ergonomic.jpg?format=webp";

export interface CommercialCategory {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  process: { step: string; desc: string }[];
}

export const commercialCategories: CommercialCategory[] = [
  {
    slug: "workstations",
    name: "Workstations",
    tagline: "Productivity by Design",
    description:
      "Modern modular workstations engineered for productivity and collaboration. From linear desks to L-shaped clusters, we design workspace layouts that maximize floor efficiency while keeping employees comfortable and focused.",
    image: workstationsImg,
    features: [
      "Panel Based & Desk Based Workstations (60mm Tile Based, Linear, L-Shape, 120°)",
      "Cabin Furniture, Meeting Rooms, Conference Tables & Training Tables",
      "Sit-Stand / Height Adjustable Tables & Foldable Tables",
      "Wooden Pedestals, Metal Pedestals, Storages (900/1200/2100mm) & Foldable Storages",
      "Cafe Tables, Dining Tables & Cafeteria Seating",
      "Under structures: 40/50mm Straight, 40mm Angular, Loop Leg, 40 Dia Leg",
    ],
    process: [
      { step: "Space Planning & Assessment", desc: "We survey your office floor plan and understand team sizes, workflows, and growth plans." },
      { step: "Layout Design & 3D Visualization", desc: "Detailed workstation layouts with 3D renders showing exact placement and configurations." },
      { step: "Material & Finish Selection", desc: "Choose from commercial-grade laminates, steel frames, and ergonomic accessories." },
      { step: "Manufacturing & Installation", desc: "Factory-built modules delivered and installed with minimal disruption to operations." },
    ],
  },
  {
    slug: "chairs",
    name: "Chairs",
    tagline: "Sit Better, Work Better",
    description:
      "We offer a wide range of seating solutions for an office space — Task Chairs, Executive Chairs, Conference Chairs, Cafe range, and Training Room Chairs. Task and Executive chairs are available with Fabric back & seat or Mesh Back and Fabric seat upholstery, plus Synchro Single/Multi Position Lock, Push Back, Fixed arms, and 2/4/6-way adjustable arms.",
    image: chairsImg,
    features: [
      "Executive Chairs: Infinity CX, Solace CX, Elite CX, Comfi HB, Ease HB",
      "Task Chairs: Y Mesh, Solace CX, ESD Lab MB, Relax MB, T Mesh, Ease HB, Comfi MB, One MB",
      "Visitor Chairs: Four leg / Cantilever base options",
      "Cafe Chairs & High Stools: Plastic shell with Powder coat / SS metal legs & Foot Ring/rest",
      "Training Chairs: With/without writing tablet, 'S' Base, Four Leg base & folding options",
      "Lounge & Waiting Area Seating: 2-seater & 3-seater, powder-coated, optional hand rest & cushions",
      "Upholstery: Fabric back & seat, Mesh back & Fabric seat",
      "Synchro Single/Multi Position Lock & Push Back mechanisms",
      "Fixed arms & 2/4/6-way adjustable arms",
    ],
    process: [
      { step: "Needs Assessment", desc: "We understand your team's seating requirements, work hours, and budget." },
      { step: "Product Selection & Trial", desc: "Choose from our range with optional on-site trial seating for key models." },
      { step: "Customization", desc: "Color, fabric, armrest, and headrest options tailored to your brand and preferences." },
      { step: "Bulk Delivery & Setup", desc: "Efficient delivery and assembly for any quantity, with warranty activation." },
    ],
  },
  {
    slug: "demountable-partitions",
    name: "Demountable Partitions",
    tagline: "Flexible Space Division",
    description:
      "Demountable partition systems that let you reconfigure office layouts without construction. Glass, solid, or mixed panels with aluminum frames — perfect for meeting rooms, cabins, and collaborative zones.",
    image: partitionsImg,
    features: [
      "Glass, solid & mixed panel options",
      "Aluminum & steel frame systems",
      "Acoustic insulation options",
      "Relocatable & reusable design",
      "Integrated blinds & smart glass",
      "Fire-rated options available",
    ],
    process: [
      { step: "Site Survey & Requirements", desc: "We assess your floor plan and identify areas needing division or privacy." },
      { step: "System Design & Specification", desc: "Custom partition layouts with material specs, acoustic ratings, and glass options." },
      { step: "Manufacturing", desc: "Precision-engineered frames and panels built to your exact measurements." },
      { step: "Installation & Commissioning", desc: "Clean, dust-free installation — typically completed over a weekend for zero disruption." },
    ],
  },
  {
    slug: "ergonomic-products",
    name: "Ergonomic Products",
    tagline: "Health-First Workspace",
    description:
      "We are associated with reputed brands to offer Monitor Arms, Laptop Locks, Edge Stoppers, Height Adjustable Tables, and many more ergonomic products for healthy working.",
    image: ergonomicImg,
    features: [
      "Height Adjustable Tables: Motorised, manual & hydraulic options",
      "Monitor Arms: Bar & Spring adjustment (single and multiple monitors)",
      "Accessories: Pen Holder, Paper Tray, Laptop Locks, Foot Rest & Name Tag",
      "Edge Stoppers & Writing Boards",
      "Lab Furniture: ESD Workstations, Lab Cabinets, Testing Tables & ESD Chairs",
      "Cable management & ergonomic desk organizers",
    ],
    process: [
      { step: "Ergonomic Assessment", desc: "We evaluate your team's workstation setup and identify improvement areas." },
      { step: "Product Recommendations", desc: "Curated selection of ergonomic products matched to individual needs." },
      { step: "Bulk Ordering & Customization", desc: "Volume pricing with optional branding and custom configurations." },
      { step: "Installation & Training", desc: "On-site setup with brief ergonomic training for employees." },
    ],
  },
];
