"use client";

import React, { useEffect, useState } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { PHASE_CONTENT } from "../data/carData";

interface ZondaExperienceProps {
  scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: ZondaExperienceProps) {
  // Telemetry simulation states
  const [telemetry, setTelemetry] = useState({
    speed: 0,
    rpm: 800,
    gear: "N",
    gForce: "0.0",
    chassisRigidity: "100%",
  });

  // Update telemetry values dynamically based on scroll progress to feel "alive"
  useEffect(() => {
    let lastSpeed = -1;
    let lastRpm = -1;
    let lastGear = "";
    let lastGForce = "";
    let lastRigidity = "";

    return scrollYProgress.on("change", (latest) => {
      let speed = 0;
      let rpm = 800;
      let gear = "N";
      let gForce = "0.0";
      let chassisRigidity = "100%";

      if (latest < 0.33) {
        // Hero / Acceleration phase
        const factor = latest / 0.33;
        speed = Math.floor(factor * 280);
        rpm = Math.floor(800 + factor * 6800);
        gear = factor < 0.1 ? "1" : factor < 0.4 ? "2" : factor < 0.7 ? "3" : "4";
        gForce = (1.0 + factor * 2.2).toFixed(1);
      } else if (latest < 0.66) {
        // Design / Aerodynamics phase
        const factor = (latest - 0.33) / 0.33;
        speed = Math.floor(280 + factor * 70);
        rpm = Math.floor(7600 - factor * 1600);
        gear = "6";
        gForce = (3.2 - factor * 0.8).toFixed(1);
        chassisRigidity = (100 - factor * 0.2).toFixed(2) + "%";
      } else {
        // Engine / Redline phase
        const factor = (latest - 0.66) / 0.34;
        speed = Math.floor(350 - (1 - factor) * 50);
        rpm = Math.floor(6000 + factor * 2000);
        gear = "6";
        gForce = (2.4 + factor * 1.1).toFixed(1);
      }

      if (
        speed !== lastSpeed ||
        rpm !== lastRpm ||
        gear !== lastGear ||
        gForce !== lastGForce ||
        chassisRigidity !== lastRigidity
      ) {
        lastSpeed = speed;
        lastRpm = rpm;
        lastGear = gear;
        lastGForce = gForce;
        lastRigidity = chassisRigidity;

        setTelemetry({
          speed,
          rpm,
          gear,
          gForce,
          chassisRigidity,
        });
      }
    });
  }, [scrollYProgress]);

  // Scroll phase calculations
  const currentPhase = useTransform(scrollYProgress, (latest) => {
    if (latest < 0.33) return "hero";
    if (latest < 0.66) return "design";
    return "engine";
  });

  // Phase-specific motion transforms
  // 1. Hero Content
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.25, 0.33], [0, 0, -50]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0.95]);

  // 2. Design Content
  const designOpacity = useTransform(scrollYProgress, [0.28, 0.35, 0.6, 0.66], [0, 1, 1, 0]);
  const designX = useTransform(scrollYProgress, [0.28, 0.35, 0.6, 0.66], [-40, 0, 0, -40]);

  // 3. Engine Content
  const engineOpacity = useTransform(scrollYProgress, [0.62, 0.7, 0.95, 1], [0, 1, 1, 1]);
  const engineX = useTransform(scrollYProgress, [0.62, 0.7, 0.95, 1], [40, 0, 0, 0]);

  // HUD elements animation
  const hudLinesOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  const handleInquireScroll = () => {
    const inquirySection = document.getElementById("inquiry-section");
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="absolute inset-0 z-10 pointer-events-none hud-grid hud-scanlines flex flex-col justify-between p-6 md:p-12 font-rajdhani">
      
      {/* 1. TOP STATS BAR (HUD header) */}
      <motion.div 
        style={{ opacity: hudLinesOpacity }}
        className="w-full flex justify-between items-start pt-16 text-[10px] tracking-[0.3em] font-orbitron text-zinc-500 border-b border-zinc-800/40 pb-4"
      >
        <div className="flex gap-8">
          <div>
            SYS.STATUS: <span className="text-emerald-500 font-bold">READY</span>
          </div>
          <div className="hidden sm:block">
            CALIBRATION: <span className="text-pagani-gold">ACTIVE</span>
          </div>
        </div>
        <div className="text-right flex gap-8">
          <div>
            CHASSIS FLEX: <span className="text-white font-bold">{telemetry.chassisRigidity}</span>
          </div>
          <div className="hidden sm:block">
            GPS: <span className="text-white">44°31&apos;25&quot;N 10°57&apos;39&quot;E</span>
          </div>
        </div>
      </motion.div>

      {/* 2. MAIN INTERACTIVE VIEWS */}
      <div className="relative flex-1 w-full flex items-center justify-between py-6">
        
        {/* LEFT SIDEBAR: Vertical Phase Indicator */}
        <div className="hidden md:flex flex-col gap-6 items-start justify-center h-full text-xs font-bold tracking-[0.2em]">
          <div className="flex items-center gap-4">
            <span className={`transition-all duration-300 ${scrollYProgress.get() < 0.33 ? "text-pagani-gold scale-110 font-black" : "text-zinc-600"}`}>01</span>
            <span className={`transition-all duration-300 ${scrollYProgress.get() < 0.33 ? "text-white" : "text-zinc-600"}`}>HERO</span>
            {scrollYProgress.get() < 0.33 && <motion.div layoutId="phase-dot" className="w-1.5 h-1.5 bg-pagani-gold rounded-full" />}
          </div>
          <div className="w-[1px] h-12 bg-zinc-800 ml-2" />
          <div className="flex items-center gap-4">
            <span className={`transition-all duration-300 ${scrollYProgress.get() >= 0.33 && scrollYProgress.get() < 0.66 ? "text-pagani-gold scale-110 font-black" : "text-zinc-600"}`}>02</span>
            <span className={`transition-all duration-300 ${scrollYProgress.get() >= 0.33 && scrollYProgress.get() < 0.66 ? "text-white" : "text-zinc-600"}`}>DESIGN</span>
            {scrollYProgress.get() >= 0.33 && scrollYProgress.get() < 0.66 && <motion.div layoutId="phase-dot" className="w-1.5 h-1.5 bg-pagani-gold rounded-full" />}
          </div>
          <div className="w-[1px] h-12 bg-zinc-800 ml-2" />
          <div className="flex items-center gap-4">
            <span className={`transition-all duration-300 ${scrollYProgress.get() >= 0.66 ? "text-pagani-gold scale-110 font-black" : "text-zinc-600"}`}>03</span>
            <span className={`transition-all duration-300 ${scrollYProgress.get() >= 0.66 ? "text-white" : "text-zinc-600"}`}>ENGINE</span>
            {scrollYProgress.get() >= 0.66 && <motion.div layoutId="phase-dot" className="w-1.5 h-1.5 bg-pagani-gold rounded-full" />}
          </div>
        </div>

        {/* CONTENT TRANSITIONS CONTAINER */}
        <div className="relative w-full md:w-3/4 h-full flex items-center justify-center">

          {/* PHASE 1: HERO */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
            className="absolute inset-0 flex flex-col justify-center items-start text-left pointer-events-auto"
          >
            <span className="text-pagani-gold font-bold tracking-[0.4em] text-xs md:text-sm font-orbitron mb-2">
              {PHASE_CONTENT.hero.subtitle}
            </span>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-[0.2em] font-orbitron leading-tight text-white mb-4 glow-gold">
              PAGANI ZONDA R
            </h1>
            <div className="h-0.5 w-24 bg-pagani-gold mb-6" />
            <div className="flex items-center gap-12 mb-8">
              <div>
                <span className="block text-[10px] tracking-[0.2em] text-zinc-500 font-orbitron">PRICE EX. TAXES</span>
                <span className="text-2xl md:text-3xl font-black text-white font-orbitron tracking-wider">{PHASE_CONTENT.hero.price}</span>
              </div>
              <div className="hidden sm:block">
                <span className="block text-[10px] tracking-[0.2em] text-zinc-500 font-orbitron">AVAILABILITY</span>
                <span className="text-xs font-bold tracking-[0.2em] text-zinc-300">15 UNITS ONLY</span>
              </div>
            </div>
            <button
              onClick={handleInquireScroll}
              className="px-8 py-3 bg-pagani-gold text-black font-bold tracking-[0.3em] font-orbitron text-xs hover:bg-bright-gold transition-colors shadow-lg hover:shadow-pagani-gold/20 cursor-pointer"
            >
              {PHASE_CONTENT.hero.cta}
            </button>
          </motion.div>

          {/* PHASE 2: DESIGN */}
          <motion.div
            style={{ opacity: designOpacity, x: designX }}
            className="absolute inset-y-0 left-0 flex flex-col justify-center items-start text-left max-w-md pointer-events-auto"
          >
            <div className="hud-corner hud-corner-tl hud-corner-br border border-zinc-800/80 bg-pagani-black/75 p-6 backdrop-blur-md">
              <span className="text-pagani-gold font-bold tracking-[0.4em] text-xs font-orbitron mb-2 block">
                {PHASE_CONTENT.design.subtitle}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-[0.2em] font-orbitron text-white mb-4">
                {PHASE_CONTENT.design.title}
              </h2>
              <div className="flex flex-col gap-4 text-zinc-400 text-sm leading-relaxed mb-6">
                {PHASE_CONTENT.design.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="border-t border-zinc-850 pt-4 flex flex-col gap-3">
                {PHASE_CONTENT.design.highlights.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 tracking-wider font-orbitron">{h.label}</span>
                    <span className="text-white font-semibold font-orbitron tracking-wide">{h.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* PHASE 3: ENGINE */}
          <motion.div
            style={{ opacity: engineOpacity, x: engineX }}
            className="absolute inset-y-0 right-0 flex flex-col justify-center items-end text-right max-w-md pointer-events-auto"
          >
            <div className="hud-corner hud-corner-tl hud-corner-br border border-zinc-800/80 bg-pagani-black/75 p-6 backdrop-blur-md">
              <span className="text-pagani-gold font-bold tracking-[0.4em] text-xs font-orbitron mb-2 block">
                {PHASE_CONTENT.engine.subtitle}
              </span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-[0.2em] font-orbitron text-white mb-4">
                {PHASE_CONTENT.engine.title}
              </h2>
              <div className="flex flex-col gap-4 text-zinc-400 text-sm leading-relaxed mb-6">
                {PHASE_CONTENT.engine.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="border-t border-zinc-850 pt-4 flex flex-col gap-3">
                {PHASE_CONTENT.engine.specs.map((s, i) => (
                  <div key={i} className="flex justify-between items-center gap-12 text-xs">
                    <span className="text-zinc-500 tracking-wider font-orbitron">{s.label}</span>
                    <span className="text-white font-semibold font-orbitron tracking-wide">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDEBAR: Telemetry Widget */}
        <motion.div 
          style={{ opacity: hudLinesOpacity }}
          className="hidden lg:flex flex-col gap-6 p-6 border border-zinc-800/40 bg-pagani-black/30 backdrop-blur-sm w-64 text-xs tracking-wider"
        >
          <div className="flex justify-between items-center border-b border-zinc-850 pb-2">
            <span className="text-zinc-500 font-orbitron text-[10px]">TELEMETRY MATRIX</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div className="flex flex-col gap-4 font-mono">
            <div>
              <div className="flex justify-between text-zinc-500 font-orbitron text-[9px] mb-1">
                <span>SPEEDOMETER</span>
                <span className="text-white">{telemetry.speed} KM/H</span>
              </div>
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  className="bg-pagani-gold h-full"
                  animate={{ width: `${(telemetry.speed / 350) * 100}%` }}
                  transition={{ type: "spring", stiffness: 60, damping: 15 }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-zinc-500 font-orbitron text-[9px] mb-1">
                <span>TACHOMETER (RPM)</span>
                <span className="text-white">{telemetry.rpm} RPM</span>
              </div>
              <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${telemetry.rpm > 7000 ? "bg-red-650" : "bg-pagani-gold"}`}
                  animate={{ width: `${(telemetry.rpm / 8500) * 100}%` }}
                  transition={{ type: "spring", stiffness: 60, damping: 15 }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-zinc-850/50 pt-3">
              <div>
                <span className="block text-zinc-500 font-orbitron text-[9px]">GEAR</span>
                <span className="text-lg font-bold text-white font-orbitron">{telemetry.gear}</span>
              </div>
              <div>
                <span className="block text-zinc-500 font-orbitron text-[9px]">G-FORCE</span>
                <span className="text-lg font-bold text-white font-orbitron">{telemetry.gForce} G</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 3. FOOTER HINTS */}
      <motion.div 
        style={{ opacity: hudLinesOpacity }}
        className="w-full flex justify-between items-center text-[10px] tracking-[0.2em] font-orbitron text-zinc-500 border-t border-zinc-800/40 pt-4"
      >
        <div>
          MODEL: <span className="text-white">ZONDA.R.TRACK</span>
        </div>
        <div className="flex items-center gap-2 animate-bounce">
          SCROLL TO EXPLORE <span className="text-pagani-gold">↓</span>
        </div>
        <div className="text-right">
          © {new Date().getFullYear()} PAGANI S.P.A.
        </div>
      </motion.div>

    </div>
  );
}
