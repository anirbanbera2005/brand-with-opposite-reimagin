"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "The Collection", href: "#experience" },
    { name: "Essence", href: "#elixir" },
    { name: "Ritual", href: "#ritual" }
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled 
            ? "bg-[#02040a]/70 backdrop-blur-xl border-b border-white/10 py-4 shadow-2xl" 
            : "bg-transparent py-6 md:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo */}
          <div className="font-serif tracking-[0.2em] text-xs md:text-sm text-white flex items-center gap-2 cursor-pointer z-50">
            <span className="font-bold">RED BULL</span> 
            <span className="text-gray-500 font-light">NOCTURNE</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-10 text-[11px] uppercase tracking-[0.3em] text-gray-400 font-medium">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-white transition-colors duration-300">
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4 z-50">
            <button 
              className={`hidden md:block text-[11px] uppercase tracking-[0.2em] font-bold px-6 py-3 rounded-full transition-all duration-500 ${
                scrolled 
                  ? "bg-white text-black hover:bg-gray-200 hover:scale-105 shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
                  : "bg-transparent text-white border border-white/30 hover:bg-white/10"
              }`}
            >
              {scrolled ? "Reserve Now" : "Explore"}
            </button>
            
            {/* Mobile Hamburger Icon */}
            <button 
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} className="text-gray-400" /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#02040a]/95 backdrop-blur-2xl flex flex-col items-center justify-center pt-20"
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="text-2xl font-serif text-white tracking-widest uppercase hover:text-[#8fa3c2] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.button 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-8 px-10 py-4 bg-white text-black text-xs uppercase tracking-[0.2em] font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                Reserve Your Allocation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}