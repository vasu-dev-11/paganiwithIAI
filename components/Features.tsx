"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INTERACTIVE_FEATURES } from "../data/carData";

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="features-section" className="relative bg-[#151515] py-24 px-6 md:px-12 border-t border-zinc-950 overflow-hidden">
      {/* Decorative radial gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pagani-gold/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pagani-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:flex justify-between items-end">
          <div className="mb-6 md:mb-0">
            <span className="text-pagani-gold font-bold tracking-[0.4em] text-xs font-orbitron block mb-3">
              ENGINEERING INTEGRITY
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[0.2em] font-orbitron text-white uppercase">
              Chassis & Dynamics
            </h2>
          </div>
          <p className="text-zinc-400 font-medium max-w-md text-sm md:text-base leading-relaxed">
            The Pagani Zonda R is not just a car; it is an investigation into the absolute limits of carbon composite sciences and aerodynamic efficiency.
          </p>
        </div>

        {/* Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Selected Feature details */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-pagani-black/50 border border-zinc-850 p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-pagani-gold" />
            
            <div className="relative">
              <span className="text-[10px] tracking-[0.3em] text-zinc-500 font-orbitron block mb-4">
                SELECTED HIGHLIGHT // 0{activeIndex + 1}
              </span>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="text-2xl md:text-3xl font-bold tracking-[0.15em] font-orbitron text-white uppercase mb-6">
                    {INTERACTIVE_FEATURES[activeIndex].title}
                  </h3>
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                    {INTERACTIVE_FEATURES[activeIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-8 pt-6 border-t border-zinc-900"
              >
                <span className="block text-[10px] tracking-[0.25em] text-zinc-500 font-orbitron mb-2">METRIC LEVEL</span>
                <span className="text-xl md:text-2xl font-bold text-pagani-gold font-orbitron tracking-wider glow-gold">
                  {INTERACTIVE_FEATURES[activeIndex].metric}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: Interactive grid to select feature */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INTERACTIVE_FEATURES.map((feature, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`group relative p-8 border cursor-pointer flex flex-col justify-between h-56 transition-all duration-500 select-none ${
                  activeIndex === index
                    ? "bg-carbon-gray/30 border-pagani-gold/70"
                    : "bg-pagani-black/20 border-zinc-900 hover:border-zinc-800 hover:bg-pagani-black/45"
                }`}
              >
                {/* Active corner indicator */}
                {activeIndex === index && (
                  <>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-pagani-gold" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-pagani-gold" />
                  </>
                )}
                
                <div className="flex justify-between items-start">
                  <span className={`text-2xl font-bold font-orbitron transition-colors duration-350 ${activeIndex === index ? "text-pagani-gold" : "text-zinc-700 group-hover:text-zinc-500"}`}>
                    0{index + 1}
                  </span>
                  <span className="text-[10px] tracking-[0.25em] text-zinc-650 font-orbitron group-hover:text-pagani-gold transition-colors duration-350">
                    ACTIVATE +
                  </span>
                </div>

                <div className="mt-auto">
                  <h4 className={`text-base md:text-lg font-bold tracking-[0.15em] font-orbitron uppercase transition-colors duration-350 ${activeIndex === index ? "text-white" : "text-zinc-400 group-hover:text-white"}`}>
                    {feature.title}
                  </h4>
                  <p className="text-zinc-500 text-xs font-medium tracking-wide mt-2 line-clamp-2">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
