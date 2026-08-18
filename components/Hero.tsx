"use client";
import { motion } from "framer-motion";
import Hero3D from "./Hero3D";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <Hero3D />
      
      {/* Gradient overlays for cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#02040a] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#02040a]/40 to-[#02040a] z-0" />

      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs tracking-[0.3em] text-gray-400 mb-6 uppercase"
        >
          Red Bull Nocturne
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-white mb-6 tracking-tight drop-shadow-2xl"
        >
          Give your mind wings.<br />
          <span className="text-gray-400 italic">Let your body rest.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-gray-300 text-lg md:text-xl font-light max-w-lg mb-10"
        >
          A premium nighttime ritual for quiet evenings.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium tracking-wide hover:bg-gray-200 transition-colors flex items-center gap-2">
            Enter the Night <span>→</span>
          </button>
          <button className="px-8 py-4 border border-white/20 text-white rounded-full font-medium tracking-wide hover:bg-white/5 transition-colors">
            Explore the Elixir
          </button>
        </motion.div>
      </div>
    </section>
  );
}