"use client";

import React from "react";
import { motion } from "framer-motion";
import { ZONDA_SPECS } from "../data/carData";

export default function SpecsGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  } as const;

  return (
    <section id="specs-section" className="relative bg-pagani-black py-24 px-6 md:px-12 border-t border-zinc-900 overflow-hidden">
      {/* Decorative subtle gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pagani-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-pagani-gold font-bold tracking-[0.4em] text-xs font-orbitron block mb-3"
          >
            TECHNICAL ARCHITECTURE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-bold tracking-[0.2em] font-orbitron text-white uppercase"
          >
            PERFORMANCE METRICS
          </motion.h2>
          <div className="h-[1px] w-24 bg-pagani-gold/45 mx-auto mt-6" />
        </div>

        {/* Specs Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {ZONDA_SPECS.map((spec, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -6, 
                borderColor: "rgba(212, 175, 55, 0.4)",
                boxShadow: "0 10px 30px -15px rgba(212, 175, 55, 0.15)"
              }}
              className="hud-corner hud-corner-tl hud-corner-br border border-zinc-800/60 bg-carbon-gray/30 backdrop-blur-sm p-8 flex flex-col justify-between h-48 transition-all duration-300"
            >
              <div>
                <span className="text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron uppercase block mb-1">
                  {spec.label}
                </span>
                {spec.detail && (
                  <span className="text-xs text-zinc-400 font-medium tracking-wide">
                    {spec.detail}
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-3xl md:text-4xl font-black text-pagani-gold font-orbitron tracking-wide block glow-gold">
                  {spec.value}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
