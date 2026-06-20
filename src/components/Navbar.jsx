import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Inicio", href: "/" },
    { label: "Nosotros", href: "/nosotros" },
    { label: "Actividades", href: "/actividades" },
    { label: "Galería", href: "/galeria" },
    { label: "Contacto", href: "/contacto" },
  ];

  return (
    <nav className="bg-white w-full z-50 relative border-b border-gray-100 shadow-sm">
      <div className="max-w-[1280px] mx-auto px-[24px]">
        <div className="flex justify-between h-[80px] items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img src="/img/icono/logop.png" alt="Logo Secundaria" className="h-[60px] md:h-[70px] w-auto drop-shadow-sm" style={{ objectFit: 'contain' }} />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-[24px]">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="text-[#0A9782] hover:text-[#0A9782]/80 px-[8px] py-[8px] text-[15px] font-normal transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-[8px] rounded-md text-[#0A9782] hover:bg-gray-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-[24px] pt-[16px] pb-[24px] space-y-[8px]">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-[12px] py-[10px] text-[16px] font-normal text-[#0A9782] hover:bg-gray-50 rounded-md"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
