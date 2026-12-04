import { useLocation } from "react-router-dom";
import { products } from "@/data/products";

const WHATSAPP_NUMBER = "919916147031";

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
      className="fixed bottom-12 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white pl-4 pr-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.35.612 4.645 1.773 6.667L2.667 29.333l6.833-1.747A13.27 13.27 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667zm7.756 18.88c-.325.915-1.883 1.747-2.613 1.853-.672.099-1.522.14-2.458-.157-.567-.18-1.294-.42-2.228-.824-3.92-1.693-6.48-5.64-6.676-5.9-.195-.26-1.594-2.12-1.594-4.045 0-1.925 1.008-2.87 1.366-3.26.358-.39.78-.488 1.04-.488.26 0 .52.003.748.014.24.012.562-.091.879.67.325.78 1.106 2.695 1.203 2.89.098.195.163.423.033.683-.13.26-.195.423-.39.65-.195.228-.41.508-.586.683-.195.195-.398.406-.17.797.227.39 1.01 1.667 2.17 2.7 1.49 1.328 2.747 1.74 3.137 1.935.39.195.618.163.845-.098.228-.26.976-1.14 1.236-1.53.26-.39.52-.325.878-.195.358.13 2.277 1.074 2.667 1.27.39.195.65.292.748.455.097.163.097.943-.228 1.858z" />
      </svg>
      <span className="text-sm font-semibold hidden sm:inline">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
