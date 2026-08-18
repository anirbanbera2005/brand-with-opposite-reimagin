"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll to create a parallax moon-rise effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const moonY = useTransform(scrollYProgress, [0, 1], [200, 0]);
  const moonOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-[120vh] flex flex-col items-center justify-end bg-[#02040a] overflow-hidden pb-32"
    >
      {/* --- BACKGROUND ATMOSPHERE --- */}
      {/* Subtle Stars */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-screen" />
      
      {/* Deep gradient to blend the top edge smoothly with the previous section */}
      <div className="absolute top-0 left-0 w-full h-64 bg-linear-to-b from-[#02040a] to-transparent z-10" />

      {/* --- PARALLAX MOON --- */}
      <motion.div 
        style={{ y: moonY, opacity: moonOpacity }}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 z-10 flex items-center justify-center pointer-events-none"
      >
        {/* Core Moon */}
        <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-[#e2e8f0] shadow-[0_0_150px_rgba(255,255,255,0.3)]" />
        {/* Outer Glows */}
        <div className="absolute w-[400px] h-[400px] md:w-[700px] md:h-[700px] rounded-full bg-[#38bdf8] blur-[120px] opacity-20" />
        <div className="absolute w-[600px] h-[600px] md:w-[1000px] md:h-[1000px] rounded-full bg-[#1e3a8a] blur-[150px] opacity-30" />
      </motion.div>

      {/* --- CONTENT --- */}
      <motion.div 
        style={{ y: textY }}
        className="relative z-20 text-center px-4 flex flex-col items-center mt-auto"
      >
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 drop-shadow-2xl"
        >
          Tomorrow can wait.
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-3xl text-gray-300 font-light italic mb-12 drop-shadow-lg"
        >
          Tonight belongs to you.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="group relative px-12 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full font-medium tracking-widest uppercase overflow-hidden transition-all duration-500 hover:bg-white hover:text-black hover:scale-105"
        >
          <span className="relative z-10 flex items-center gap-3">
            Enter the Night <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
          </span>
          {/* Subtle button hover glow */}
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/100 transition-colors duration-500 z-0" />
        </motion.button>
      </motion.div>

      {/* --- FOOTER --- */}
      <footer className="absolute bottom-8 z-20 text-xs text-gray-500 tracking-[0.2em] text-center w-full uppercase">
        © {new Date().getFullYear()} RED BULL NOCTURNE. A FICTIONAL CREATIVE CONCEPT.
      </footer>
    </section>
  );
}