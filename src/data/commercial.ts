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
      "Linear, L-shaped & cluster configurations",
      "Built-in cable management systems",
      "Modular & reconfigurable designs",
      "Privacy screens & desk dividers",
      "Integrated power & data outlets",
      "Customizable sizes & finishes",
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
      "Premium office chairs designed for 8+ hours of comfortable seating. From executive chairs to task chairs, every model features ergonomic lumbar support, adjustable armrests, and breathable mesh backs.",
    image: chairsImg,
    features: [
      "Ergonomic lumbar support systems",
      "Adjustable armrests & headrests",
      "Breathable mesh & premium upholstery",
      "Heavy-duty bases with smooth castors",
      "Tilt tension & seat depth adjustment",
      "BIFMA-certified durability",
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
      "A complete range of ergonomic accessories to complement your workspace. Standing desks, monitor arms, keyboard trays, footrests, and more — designed to reduce strain and boost productivity.",
    image: ergonomicImg,
    features: [
      "Sit-stand desk converters",
      "Monitor arms & laptop stands",
      "Ergonomic keyboard trays",
      "Anti-fatigue mats & footrests",
      "Cable management solutions",
      "Desk organizers & accessories",
    ],
    process: [
      { step: "Ergonomic Assessment", desc: "We evaluate your team's workstation setup and identify improvement areas." },
      { step: "Product Recommendations", desc: "Curated selection of ergonomic products matched to individual needs." },
      { step: "Bulk Ordering & Customization", desc: "Volume pricing with optional branding and custom configurations." },
      { step: "Installation & Training", desc: "On-site setup with brief ergonomic training for employees." },
    ],
  },
];
