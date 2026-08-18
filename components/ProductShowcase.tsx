"use client";
import { motion } from "framer-motion";

const benefits = [
  { title: "Zero Caffeine", desc: "Formulated entirely for the quiet hours." },
  { title: "Carbonated Midnight", desc: "A gentle, refined sparkle that dances on the palate." },
  { title: "Tasting Notes", desc: "Dark cherry, vanilla bean, and a whisper of lavender." },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#02040a] relative overflow-hidden" id="experience">
      
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#1a2b4c] rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs md:text-sm tracking-[0.4em] text-[#d4af37] mb-6 block uppercase"
          >
            The Collection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif text-white mb-6"
          >
            Meet Nocturne.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto px-4"
          >
            The art of switching off, bottled. A rich, sophisticated experience crafted exclusively for the evening.
          </motion.p>
        </div>

        {/* Product Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Left: The Sensual Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8 md:gap-10 order-2 lg:order-1"
          >
            {benefits.map((item, i) => (
              <div key={i} className="border-b border-white/10 pb-6 md:pb-8 group">
                <h3 className="text-xl md:text-2xl font-serif text-white mb-2 md:mb-3 group-hover:text-[#8fa3c2] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-400 font-light tracking-wide leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}

            <div className="pt-4 text-center md:text-left">
              <button className="px-10 py-4 bg-white text-black text-xs md:text-sm uppercase tracking-[0.2em] font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Reserve Your Allocation
              </button>
              <p className="text-[10px] md:text-xs text-gray-600 tracking-widest mt-4 uppercase">
                Limited batches produced monthly.
              </p>
            </div>
          </motion.div>

          {/* Right: The Visual Silhouette */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[450px] md:h-[600px] rounded-2xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 flex items-center justify-center group overflow-hidden order-1 lg:order-2"
          >
            {/* Interactive Light Reveal on Hover */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08)_0%,_transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            
            {/* Abstract Bottle Silhouette (CSS Representation) */}
            <div className="relative w-[120px] md:w-[140px] h-[350px] md:h-[400px] flex flex-col items-center">
              {/* Cap */}
              <div className="w-[35px] md:w-[45px] h-[25px] md:h-[30px] bg-gradient-to-r from-gray-400 via-white to-gray-400 rounded-t-md shadow-lg z-20" />
              {/* Neck */}
              <div className="w-[30px] md:w-[40px] h-[50px] md:h-[60px] bg-white/[0.02] border-x border-white/20 backdrop-blur-md z-10" />
              {/* Body */}
              <div className="w-[120px] md:w-[140px] h-[275px] md:h-[310px] bg-white/[0.02] border border-white/20 rounded-[40px] backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col justify-end p-6 relative overflow-hidden group-hover:border-white/40 transition-colors duration-700">
                {/* Liquid Glow inside body */}
                <div className="absolute bottom-0 left-0 w-full h-[85%] bg-gradient-to-t from-[#1a2b4c]/80 to-transparent z-0" />
                {/* Label */}
                <div className="relative z-10 w-full h-1/2 border-t border-white/20 pt-4 flex flex-col items-center">
                   <div className="w-10 md:w-12 h-[1px] bg-[#d4af37]/50 mb-4" />
                   <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-white/80 font-serif rotate-90 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
                     NOCTURNE
                   </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}