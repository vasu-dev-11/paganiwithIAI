"use client";

import { useScroll, motion, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import ZondaScrollCanvas from "../components/ZondaScrollCanvas";
import ZondaExperience from "../components/ZondaExperience";
import SpecsGrid from "../components/SpecsGrid";
import Features from "../components/Features";
import Footer from "../components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loadPercent, setLoadPercent] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Bind useScroll to the container height (600vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Lock scrolling during the asset loading phase
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
      window.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <main className="bg-pagani-black relative min-h-screen">
      
      {/* Immersive Preloading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ 
              y: "-100%", 
              transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
            }}
            className="fixed inset-0 z-50 bg-pagani-black flex flex-col justify-between p-8 md:p-12 font-rajdhani"
          >
            {/* HUD Top Info */}
            <div className="flex justify-between items-center text-[10px] tracking-[0.3em] text-zinc-650 font-orbitron">
              <span>SYSTEM CONFIGURATION INITIALIZATION...</span>
              <span>ATELIER MODENA PORTAL</span>
            </div>

            {/* Immersive Progress Display */}
            <div className="flex flex-col items-center justify-center">
              <span className="text-[10px] tracking-[0.4em] text-pagani-gold font-orbitron mb-4 animate-pulse">
                LOADING HIGH-RESOLUTION ROTATIONAL IMAGES
              </span>
              <h1 className="text-8xl md:text-9xl font-black font-orbitron text-white tracking-widest select-none flex items-baseline">
                {loadPercent}
                <span className="text-xl md:text-2xl text-pagani-gold font-bold ml-2">%</span>
              </h1>
              
              {/* Outer bar */}
              <div className="w-64 h-[1px] bg-zinc-900 mt-8 relative overflow-hidden">
                <motion.div
                  className="bg-pagani-gold h-full absolute left-0 top-0"
                  animate={{ width: `${loadPercent}%` }}
                  transition={{ ease: "easeOut", duration: 0.1 }}
                />
              </div>
            </div>

            {/* HUD Bottom Info */}
            <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-zinc-650 font-orbitron">
              <span>PAGANI AUTOMOBILI S.P.A.</span>
              <span>TRACK INTEGRATION UNIT // ZONDA R</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Luxury Header */}
      <Navbar />

      {/* 600vh scroll container for sticky canvas sequence */}
      <section 
        ref={containerRef} 
        className="relative h-[600vh]"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={192}
            imageFolderPath="/images/zondasequence"
            onLoadingProgress={(pct) => setLoadPercent(pct)}
            onLoaded={() => setIsLoading(false)}
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Natural scrollable secondary segments */}
      <div className="relative z-20 bg-pagani-black shadow-[0_-50px_100px_rgba(0,0,0,0.95)]">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
      
    </main>
  );
}
