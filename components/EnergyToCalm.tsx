"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function EnergyToCalm() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // --- ENERGY ANIMATIONS (Fades out fully by 30% scroll) ---
  const energyOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const energyScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.5]);
  const energyBlur = useTransform(scrollYProgress, [0.2, 0.3], ["blur(0px)", "blur(20px)"]);
  const energyY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);

  // --- CALM ANIMATIONS (Starts fading in at 35%, locks in place from 45% to 100%) ---
  const calmOpacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 1]);
  const calmScale = useTransform(scrollYProgress, [0.35, 0.45], [0.8, 1]);
  const calmBlur = useTransform(scrollYProgress, [0.35, 0.45], ["blur(20px)", "blur(0px)"]);
  const calmY = useTransform(scrollYProgress, [0.35, 0.45], [50, 0]);

  // --- BACKGROUND SHIFT ---
  const bgRedOpacity = useTransform(scrollYProgress, [0, 0.3], [0.1, 0]);
  const bgBlueOpacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 0.15]);

  return (
    
    <section ref={containerRef} className="h-[300vh] relative bg-[#02040a]">
      
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Dynamic Background Glows */}
        <motion.div 
          style={{ opacity: bgRedOpacity }} 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#3b0918_0%,_transparent_50%)]" 
        />
        <motion.div 
          style={{ opacity: bgBlueOpacity }} 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a2b4c_0%,_transparent_60%)]" 
        />

        {/* 1. ENERGY CONTENT */}
        <motion.div 
          style={{ 
            opacity: energyOpacity, 
            scale: energyScale,
            filter: energyBlur,
            y: energyY
          }} 
          className="absolute text-center flex flex-col items-center"
        >
          <span className="text-sm tracking-[0.4em] text-red-500 mb-6 uppercase">The Past</span>
          <h2 className="text-7xl md:text-9xl font-serif text-white mb-6 tracking-tighter drop-shadow-[0_0_30px_rgba(225,29,72,0.3)]">
            ENERGY
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 tracking-[0.2em] uppercase font-light">
            Fast. Loud. Always moving.
          </p>
        </motion.div>

        {/* 2. CALM CONTENT */}
        <motion.div 
          style={{ 
            opacity: calmOpacity, 
            scale: calmScale,
            filter: calmBlur,
            y: calmY
          }} 
          className="absolute text-center flex flex-col items-center"
        >
          <span className="text-sm tracking-[0.4em] text-[#8fa3c2] mb-6 uppercase">The Present</span>
          <h2 className="text-7xl md:text-9xl font-serif text-white mb-6 tracking-tighter drop-shadow-[0_0_40px_rgba(56,189,248,0.2)]">
            CALM
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 tracking-[0.3em] uppercase font-light">
            Slow. Quiet. Yours.
          </p>
        </motion.div>

      </div>
    </section>
  );
}