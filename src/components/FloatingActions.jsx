import { FaWhatsapp, FaPhone } from "react-icons/fa";

const FloatingActions = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href="https://wa.me/94725585509"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="group relative h-14 w-14 rounded-full grid place-items-center bg-[hsl(142,76%,45%)] text-white shadow-lg hover:scale-110 transition-all"
      >
        <FaWhatsapp size={24} />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-full glass text-xs whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
          Chat on WhatsApp
        </span>
      </a>
      <a
        href="tel:+94725585509"
        aria-label="Call us"
        className="group relative h-14 w-14 rounded-full grid place-items-center bg-gradient-primary text-white shadow-lg hover:scale-110 transition-all"
      >
        <FaPhone size={20} />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-full glass text-xs whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
          +94 72 558 5509
        </span>
      </a>
    </div>
  );
};

export default FloatingActions;
