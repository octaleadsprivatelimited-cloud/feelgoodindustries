import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { products } from "@/data/products";

const WHATSAPP_NUMBER = "919999999999"; // Replace with actual number

const WhatsAppButton = () => {
  const location = useLocation();

  const getMessage = () => {
    const match = location.pathname.match(/^\/products\/(\d+)$/);
    if (match) {
      const product = products.find((p) => p.id === match[1]);
      if (product) {
        return `Hi! I'm interested in the "${product.name}" (${product.category}). Could you share more details, pricing and availability?`;
      }
    }
    return "Hi! I'm browsing your furniture collection and would like to know more.";
  };

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(getMessage())}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white pl-4 pr-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      <MessageCircle size={22} fill="white" strokeWidth={0} />
      <span className="text-sm font-semibold hidden sm:inline">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
