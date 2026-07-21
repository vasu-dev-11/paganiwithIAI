"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", country: "", message: "" });
    }, 4000);
  };

  return (
    <footer id="inquiry-section" className="relative bg-pagani-black text-white border-t border-zinc-900 pt-24 pb-12 overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-b from-pagani-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-20">
          
          {/* Left Panel: Contact info & Branding */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="text-pagani-gold font-bold tracking-[0.4em] text-xs font-orbitron block mb-3">
                OFFICIAL PORTAL
              </span>
              <h2 className="text-3xl md:text-5xl font-black tracking-[0.2em] font-orbitron text-white uppercase mb-8">
                ACQUISITION
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
                Each Pagani Zonda R is custom-tailored to the owner&apos;s exact requirements at the Atelier in Modena. Connect with our client relations team to initiate your request.
              </p>
            </div>

            <div className="flex flex-col gap-6 text-xs tracking-[0.15em] text-zinc-500 font-orbitron mt-6">
              <div>
                <span className="block text-zinc-650 text-[10px] mb-1">ATELIER ADDRESS</span>
                <span className="text-zinc-300">Via dell&apos;Artigianato, 10, 41018 San Cesario sul Panaro MO, Italy</span>
              </div>
              <div>
                <span className="block text-zinc-650 text-[10px] mb-1">COMMUNICATION</span>
                <a href="mailto:relations@pagani.com" className="text-pagani-gold hover:underline">relations@pagani.com</a>
                <span className="block mt-1 text-zinc-400">+39 059 863 0001</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Inquiry Form */}
          <div className="lg:col-span-7 hud-corner hud-corner-tl hud-corner-br border border-zinc-850 bg-carbon-gray/15 p-8 md:p-12 relative">
            <h3 className="text-lg md:text-xl font-bold tracking-[0.2em] font-orbitron text-white uppercase mb-8 border-b border-zinc-900 pb-4">
              ACQUISITION DOSSIER REQUEST
            </h3>

            {formSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center flex flex-col items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full border border-pagani-gold flex items-center justify-center mb-6">
                  <span className="text-pagani-gold text-2xl">✓</span>
                </div>
                <h4 className="text-lg font-bold tracking-[0.2em] font-orbitron text-white uppercase mb-2">
                  TRANSMISSION SUCCESSFUL
                </h4>
                <p className="text-zinc-500 text-xs tracking-wider max-w-xs">
                  Your inquiry has been logged into the Pagani registry. A client liaison officer will verify your credentials shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col">
                    <label className="text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron mb-2 uppercase">
                      01 // FULL NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-transparent border-b border-zinc-800 py-3 text-sm text-white focus:outline-none focus:border-pagani-gold transition-colors font-rajdhani tracking-wide"
                      placeholder="e.g. HORACIO PAGANI"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron mb-2 uppercase">
                      02 // EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-transparent border-b border-zinc-800 py-3 text-sm text-white focus:outline-none focus:border-pagani-gold transition-colors font-rajdhani tracking-wide"
                      placeholder="e.g. client@domain.com"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron mb-2 uppercase">
                    03 // COUNTRY OF RESIDENCE
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="bg-transparent border-b border-zinc-800 py-3 text-sm text-white focus:outline-none focus:border-pagani-gold transition-colors font-rajdhani tracking-wide"
                    placeholder="e.g. ITALY"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron mb-2 uppercase">
                    04 // PORTFOLIO OR ENQUIRY OVERVIEW
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-transparent border border-zinc-800 p-3 text-sm text-white focus:outline-none focus:border-pagani-gold transition-colors font-rajdhani tracking-wide resize-none"
                    placeholder="Describe your collection profile or acquisition parameters..."
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 py-4 bg-transparent border border-pagani-gold text-pagani-gold text-xs font-bold tracking-[0.3em] font-orbitron hover:bg-pagani-gold hover:text-black transition-all duration-300 cursor-pointer text-center"
                >
                  TRANSMIT REQUEST PROTOCOL
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Sub-bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-zinc-900 pt-8 text-[10px] tracking-[0.2em] font-orbitron text-zinc-600 gap-4">
          <div className="flex items-center gap-6">
            <span className="hover:text-pagani-gold transition-colors cursor-pointer">PRIVACY POLICY</span>
            <span className="hover:text-pagani-gold transition-colors cursor-pointer">TERMS OF SALE</span>
            <span className="hover:text-pagani-gold transition-colors cursor-pointer">PRESS ROOM</span>
          </div>
          <div>
            DESIGNED BY ANTIGRAVITY / ADVANCED AGENTIC CODING
          </div>
        </div>

      </div>
    </footer>
  );
}
