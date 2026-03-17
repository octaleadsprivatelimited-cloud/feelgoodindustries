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

const highBackImage = "/products/high-back-chairs.jpg";
const mediumBackImage = "/products/medium-back-chairs.jpg";
const visitorImage = "/products/visitor-chairs.jpg";
const lowBackImage = "/products/low-back-chairs.jpg";
const premiumImage = "/products/premium-chairs.jpg";
const trainingImage = "/products/training-chairs.jpg";

export const categories: Category[] = [
  { id: "1", name: "High Back Chairs", slug: "high-back-chairs", image: highBackImage },
  { id: "2", name: "Medium Back Chairs", slug: "medium-back-chairs", image: mediumBackImage },
  { id: "3", name: "Visitor Chairs", slug: "visitor-chairs", image: visitorImage },
  { id: "4", name: "Low Back Chairs", slug: "low-back-chairs", image: lowBackImage },
  { id: "5", name: "Premium / Special Chairs", slug: "premium-special-chairs", image: premiumImage },
  { id: "6", name: "Training Chairs", slug: "training-chairs", image: trainingImage },
];

export const products: Product[] = [
  { id: "1", name: "POSH HIGH BACK", description: "Executive high back chair with plush ergonomic support and a premium boardroom-ready silhouette.", category: "High Back Chairs", image: highBackImage, status: "active", tag: "Executive" },
  { id: "2", name: "INFINITY", description: "Contemporary high back task chair designed for long work hours with refined posture support.", category: "High Back Chairs", image: highBackImage, status: "active" },
  { id: "3", name: "SOLACE CX", description: "High back executive chair balancing comfort, structure, and a polished office presence.", category: "High Back Chairs", image: highBackImage, status: "active" },
  { id: "4", name: "ERGO HIGH BACK", description: "Ergonomic high back chair built for focused work, lumbar comfort, and daily performance.", category: "High Back Chairs", image: highBackImage, status: "active", tag: "Ergonomic" },
  { id: "5", name: "EASE HIGH BACK", description: "Clean-lined high back chair offering relaxed seating comfort with modern executive styling.", category: "High Back Chairs", image: highBackImage, status: "active" },
  { id: "6", name: "ELITE HIGH BACK", description: "Premium high back office chair with a confident profile suited for leadership spaces.", category: "High Back Chairs", image: highBackImage, status: "active" },
  { id: "7", name: "COMFY HIGH BACK", description: "Comfort-first high back chair crafted for everyday executive cabins and workstation use.", category: "High Back Chairs", image: highBackImage, status: "active" },
  { id: "8", name: "RELAX HIGH BACK", description: "Softly contoured high back chair created for smooth posture support and all-day comfort.", category: "High Back Chairs", image: highBackImage, status: "active" },

  { id: "9", name: "SOLACE EX", description: "Versatile medium back chair with balanced support, mobility, and a clean workplace aesthetic.", category: "Medium Back Chairs", image: mediumBackImage, status: "active", tag: "Popular" },
  { id: "10", name: "ERGO MEDIUM BACK", description: "Ergonomic medium back task chair designed for agile office setups and daily comfort.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "11", name: "EASE MEDIUM BACK", description: "Medium back office chair with understated styling and dependable comfort for focused work.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "12", name: "ELITE MEDIUM BACK", description: "Refined medium back chair that brings premium detailing to compact workspaces.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "13", name: "COMFY MEDIUM BACK", description: "Supportive medium back chair made for everyday office routines and extended sitting.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "14", name: "ONE MEDIUM BACK", description: "Minimal, practical medium back chair tailored for modern workstations and team areas.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "15", name: "Y MESH MEDIUM BACK", description: "Breathable mesh medium back chair with a lighter visual profile and ergonomic comfort.", category: "Medium Back Chairs", image: mediumBackImage, status: "active", tag: "Mesh" },
  { id: "16", name: "RELAX MEDIUM BACK", description: "Flexible medium back chair delivering comfort-driven support for productive office seating.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },
  { id: "17", name: "JAZZ", description: "Stylish medium back chair with a modern silhouette suited for collaborative office environments.", category: "Medium Back Chairs", image: mediumBackImage, status: "active" },

  { id: "18", name: "COMFY VISITOR", description: "Visitor chair with welcoming comfort and a professional appearance for meeting areas.", category: "Visitor Chairs", image: visitorImage, status: "active" },
  { id: "19", name: "RELAX VISITOR", description: "Well-cushioned visitor chair designed to keep reception and guest spaces comfortable.", category: "Visitor Chairs", image: visitorImage, status: "active" },
  { id: "20", name: "JAZZ VISITOR", description: "Contemporary visitor chair with a polished frame and clean-lined hospitality appeal.", category: "Visitor Chairs", image: visitorImage, status: "active" },
  { id: "21", name: "NANO VISITOR", description: "Compact visitor chair ideal for waiting areas, cabins, and professional discussion zones.", category: "Visitor Chairs", image: visitorImage, status: "active" },

  { id: "22", name: "NANO", description: "Compact low back office chair with a sleek profile for agile and space-efficient workstations.", category: "Low Back Chairs", image: lowBackImage, status: "active" },
  { id: "23", name: "ALFA", description: "Low back task chair offering clean support and minimalist styling for modern office layouts.", category: "Low Back Chairs", image: lowBackImage, status: "active" },

  { id: "24", name: "RESOLUTE HIGH BACK", description: "Luxury executive chair with premium cushioning, elevated materials, and an unmistakably senior presence.", category: "Premium / Special Chairs", image: premiumImage, status: "active", tag: "Premium" },

  { id: "25", name: "NEEV TRAINING CHAIR", description: "Training chair designed for seminars and learning spaces with practical comfort and mobility.", category: "Training Chairs", image: trainingImage, status: "active" },
  { id: "26", name: "T1-TRAINING CHAIR", description: "Streamlined training chair created for classroom, workshop, and conference seating setups.", category: "Training Chairs", image: trainingImage, status: "active" },
  { id: "27", name: "FTC-TRAINING CHAIR", description: "Functional training chair tailored for dynamic learning rooms and collaborative sessions.", category: "Training Chairs", image: trainingImage, status: "active", tag: "Training" },
];
