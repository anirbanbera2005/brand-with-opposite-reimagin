"use client";
import { motion } from "framer-motion";

const elixirs = [
  { 
    name: "Midnight Lotus", 
    desc: "Deep botanical calm with a bioluminescent aura.",
    aurora1: "rgba(76, 29, 149, 0.6)", // Neon Purple
    aurora2: "rgba(30, 58, 138, 0.6)", // Deep Blue
  },
  { 
    name: "Lunar Silk", 
    desc: "Smooth, gravity-defying serenity for the mind.",
    aurora1: "rgba(56, 189, 248, 0.5)", // Neon Sky Blue
    aurora2: "rgba(255, 255, 255, 0.3)", // Silver
  },
  { 
    name: "Stellar Extract", 
    desc: "A warm, golden undertone for restorative rest.",
    aurora1: "rgba(251, 191, 36, 0.5)", // Neon Gold
    aurora2: "rgba(180, 83, 9, 0.6)", // Deep Amber
  },
  { 
    name: "Nebula Essence", 
    desc: "Subtle cosmic energy shifting into absolute stillness.",
    aurora1: "rgba(225, 29, 72, 0.5)", // Neon Crimson (Red Bull nod)
    aurora2: "rgba(88, 28, 135, 0.6)", // Dark Magenta
  },
];

export default function Ingredients() {
  return (
    <section className="py-32 px-6 bg-[#02040a]" id="elixir">
      {/* 
        Pure CSS keyframes for the Aurora effect. 
        Injected here so you don't have to touch globals.css.
        CSS animations are offloaded to the GPU, eliminating scroll lag.
      */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes aurora-1 {
          0% { transform: scale(1) translate(0px, 0px) rotate(0deg); }
          50% { transform: scale(1.5) translate(20px, -30px) rotate(90deg); }
          100% { transform: scale(1) translate(0px, 0px) rotate(180deg); }
        }
        @keyframes aurora-2 {
          0% { transform: scale(1.2) translate(0px, 0px) rotate(0deg); }
          50% { transform: scale(0.8) translate(-30px, 20px) rotate(-90deg); }
          100% { transform: scale(1.2) translate(0px, 0px) rotate(-180deg); }
        }
        .animate-aurora-1 { animation: aurora-1 8s infinite alternate ease-in-out; will-change: transform; }
        .animate-aurora-2 { animation: aurora-2 10s infinite alternate ease-in-out; will-change: transform; }
      `}} />

      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-sm tracking-[0.3em] text-gray-400 mb-4 uppercase">The Elixir</h2>
          <p className="text-4xl font-serif text-white">Essence of the Night</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {elixirs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative h-[400px] rounded-2xl border border-white/5 bg-[#050814] overflow-hidden cursor-pointer hover:border-white/20 transition-colors duration-500 flex flex-col justify-end p-8"
            >
              {/* --- DYNAMIC NEON AURORA BACKGROUND --- */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out overflow-hidden">
                {/* Aurora Orb 1 */}
                <div 
                  className="absolute top-[-20%] left-[-20%] w-[150%] h-[150%] rounded-full blur-[60px] animate-aurora-1"
                  style={{ background: `radial-gradient(circle, ${item.aurora1} 0%, transparent 60%)` }}
                />
                {/* Aurora Orb 2 */}
                <div 
                  className="absolute bottom-[-20%] right-[-20%] w-[150%] h-[150%] rounded-full blur-[60px] animate-aurora-2"
                  style={{ background: `radial-gradient(circle, ${item.aurora2} 0%, transparent 60%)` }}
                />
                {/* Dark overlay to keep text readable */}
                <div className="absolute inset-0 bg-linear-to-t from-[#02040a] via-[#02040a]/40 to-transparent z-10" />
              </div>

              {/* --- TEXT CONTENT --- */}
              <div className="relative z-20 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <h3 className="text-3xl font-serif text-white mb-3 drop-shadow-lg">{item.name}</h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}