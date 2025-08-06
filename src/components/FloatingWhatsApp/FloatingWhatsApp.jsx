import { FaWhatsapp } from "react-icons/fa";

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/917455059476" // Replace with your WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed  bottom-20 md:bottom-8 right-7 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all flex items-center gap-2 z-[9999]"
    >
      <FaWhatsapp className="text-2xl "  />
      {/* <span className="hidden md:inline text-sm font-semibold">Chat with Us</span> */}
    </a>
  );
};

export default FloatingWhatsApp;
