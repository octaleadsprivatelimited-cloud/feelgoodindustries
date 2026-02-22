import kitchenImg from "@/assets/residential-kitchen.jpg?format=webp";
import wardrobesImg from "@/assets/residential-wardrobes.jpg?format=webp";
import bedsImg from "@/assets/residential-beds.jpg?format=webp";
import sofaImg from "@/assets/residential-sofa.jpg?format=webp";
import turnkeyImg from "@/assets/residential-turnkey.jpg?format=webp";

export interface ResidentialCategory {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  process: { step: string; desc: string }[];
}

export const residentialCategories: ResidentialCategory[] = [
  {
    slug: "kitchen",
    name: "Kitchen",
    tagline: "The Heart of Your Home",
    description:
      "We design modular kitchens that blend style with functionality. From L-shaped to island kitchens, every layout is optimized for workflow, storage, and aesthetics — using premium materials and hardware.",
    image: kitchenImg,
    features: [
      "Modular & semi-modular layouts",
      "Premium soft-close hardware",
      "Granite, quartz & marble countertops",
      "Built-in appliance integration",
      "Customized storage solutions",
      "Anti-scratch & waterproof finishes",
    ],
    process: [
      { step: "Site Visit & Measurement", desc: "Our team visits your space, takes precise measurements and understands your cooking habits." },
      { step: "Design & 3D Visualization", desc: "We create detailed 3D renders so you can see your kitchen before it's built." },
      { step: "Material Selection", desc: "Choose from premium laminates, acrylics, PU finishes, and top-brand hardware." },
      { step: "Manufacturing & Installation", desc: "Factory-precision manufacturing followed by expert on-site installation." },
    ],
  },
  {
    slug: "wardrobes",
    name: "Wardrobes",
    tagline: "Organized Elegance",
    description:
      "Custom-designed wardrobes that maximize every inch of space. Walk-in closets, sliding wardrobes, and hinged options — all crafted with premium materials and intelligent storage solutions.",
    image: wardrobesImg,
    features: [
      "Walk-in & sliding door options",
      "LED-lit interiors",
      "Pull-out drawers & accessories trays",
      "Mirror integration",
      "Humidity-resistant finishes",
      "Customizable compartments",
    ],
    process: [
      { step: "Space Assessment", desc: "We evaluate your room layout and storage needs for the perfect wardrobe design." },
      { step: "Custom Design", desc: "Tailored layouts with 3D visualization for every shelf, drawer, and hanging space." },
      { step: "Material & Finish Selection", desc: "Choose from veneer, laminate, lacquer, or glass finishes." },
      { step: "Precision Installation", desc: "Factory-made modules assembled on-site for a perfect, seamless fit." },
    ],
  },
  {
    slug: "beds",
    name: "Beds",
    tagline: "Sleep in Luxury",
    description:
      "Designer beds with integrated storage, upholstered headboards, and premium finishes. From platform beds to hydraulic storage beds — crafted for comfort and style.",
    image: bedsImg,
    features: [
      "Hydraulic & manual storage options",
      "Upholstered & wooden headboards",
      "Premium foam & orthopaedic support",
      "Side table integration",
      "Under-bed lighting options",
      "Customizable sizes & finishes",
    ],
    process: [
      { step: "Design Consultation", desc: "We discuss your sleep preferences, room size, and style choices." },
      { step: "Material & Upholstery Selection", desc: "Choose from solid wood, engineered wood, or metal frames with fabric or leather upholstery." },
      { step: "Custom Manufacturing", desc: "Each bed is built to your exact specifications in our workshop." },
      { step: "Delivery & Setup", desc: "White-glove delivery with complete assembly and placement." },
    ],
  },
  {
    slug: "premium-sofa",
    name: "Premium Sofa",
    tagline: "Comfort Meets Craftsmanship",
    description:
      "Bespoke sofas designed to be the centerpiece of your living room. From sectionals to recliners, every piece is handcrafted with premium fabrics and high-density foam for lasting comfort.",
    image: sofaImg,
    features: [
      "Custom sizes & configurations",
      "Premium fabric & leather options",
      "High-density foam cushioning",
      "Solid hardwood frames",
      "Recliner & modular options",
      "Stain-resistant & easy-clean fabrics",
    ],
    process: [
      { step: "Style & Size Consultation", desc: "We help you choose the perfect size, style, and configuration for your living room." },
      { step: "Fabric & Material Selection", desc: "Browse our extensive library of premium fabrics, leathers, and finishes." },
      { step: "Handcrafted Production", desc: "Master craftsmen build your sofa with precision joinery and expert upholstery." },
      { step: "Delivery & Placement", desc: "Professional delivery with careful placement and final quality check." },
    ],
  },
  {
    slug: "turnkey-interiors",
    name: "Turnkey Interiors",
    tagline: "Move-In Ready Homes",
    description:
      "Complete home interiors from design to execution. We handle everything — kitchen, wardrobes, beds, living room, false ceiling, lighting, and decor — so you get a fully finished, move-in ready home.",
    image: turnkeyImg,
    features: [
      "Complete home design & execution",
      "All rooms included (kitchen, bedroom, living, dining)",
      "False ceiling & lighting design",
      "Electrical & plumbing coordination",
      "Painting & wall treatments",
      "Furniture, decor & styling",
    ],
    process: [
      { step: "Home Assessment & Briefing", desc: "We visit your home, understand your lifestyle, budget and design preferences." },
      { step: "Concept & 3D Design", desc: "Full home 3D visualization with room-by-room design presentation." },
      { step: "Material Finalization & Quotation", desc: "Detailed quotation with material samples and final selections." },
      { step: "Execution & Handover", desc: "End-to-end project management with quality checks and timely handover." },
    ],
  },
];
