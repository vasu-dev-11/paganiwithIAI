"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-pagani-black/85 backdrop-blur-md border-pagani-gold/20 py-4"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            <span className="text-xl md:text-2xl font-bold tracking-[0.25em] text-white font-orbitron">
              PAGANI <span className="text-pagani-gold glow-gold">ZONDA R</span>
            </span>
          </div>

          {/* Center navigation links */}
          <nav className="hidden md:flex items-center gap-10 text-xs font-medium tracking-[0.25em] font-rajdhani text-zinc-400">
            <button
              onClick={() => scrollToSection("sequence-section")}
              className="hover:text-pagani-gold hover:glow-gold transition-all cursor-pointer bg-transparent border-none"
            >
              CHASSIS VIEW
            </button>
            <button
              onClick={() => scrollToSection("specs-section")}
              className="hover:text-pagani-gold hover:glow-gold transition-all cursor-pointer bg-transparent border-none"
            >
              SPECIFICATIONS
            </button>
            <button
              onClick={() => scrollToSection("features-section")}
              className="hover:text-pagani-gold hover:glow-gold transition-all cursor-pointer bg-transparent border-none"
            >
              ENGINEERING
            </button>
          </nav>

          {/* Inquire Button */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection("inquiry-section")}
              className="relative overflow-hidden px-6 py-2 border border-pagani-gold/50 bg-transparent text-xs font-semibold tracking-[0.2em] font-orbitron text-pagani-gold transition-all duration-500 hover:text-black hover:border-pagani-gold cursor-pointer"
            >
              <span className="absolute inset-0 bg-pagani-gold transition-transform duration-500 transform -translate-x-full hover:translate-x-0 -z-10" />
              INQUIRE NOW
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 border border-zinc-800 bg-transparent rounded cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-0 z-40 bg-pagani-black/98 backdrop-blur-lg pt-24 px-8 flex flex-col gap-8 md:hidden"
          >
            <button
              onClick={() => scrollToSection("sequence-section")}
              className="text-left text-lg font-bold tracking-[0.25em] font-orbitron text-zinc-300 hover:text-pagani-gold transition-all bg-transparent border-none"
            >
              CHASSIS VIEW
            </button>
            <button
              onClick={() => scrollToSection("specs-section")}
              className="text-left text-lg font-bold tracking-[0.25em] font-orbitron text-zinc-300 hover:text-pagani-gold transition-all bg-transparent border-none"
            >
              SPECIFICATIONS
            </button>
            <button
              onClick={() => scrollToSection("features-section")}
              className="text-left text-lg font-bold tracking-[0.25em] font-orbitron text-zinc-300 hover:text-pagani-gold transition-all bg-transparent border-none"
            >
              ENGINEERING
            </button>
            <button
              onClick={() => scrollToSection("inquiry-section")}
              className="mt-4 text-center py-3 border border-pagani-gold text-sm font-bold tracking-[0.2em] font-orbitron text-pagani-gold bg-transparent cursor-pointer"
            >
              INQUIRE NOW
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
