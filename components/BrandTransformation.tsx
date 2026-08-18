"use client";
import { motion } from "framer-motion";

const items = [
  { from: "ENERGY", to: "REST" },
  { from: "ADRENALINE", to: "SERENITY" },
  { from: "DAY", to: "NIGHT" },
  { from: "PERFORMANCE", to: "RECOVERY" },
];

export default function BrandTransformation() {
  return (
    <section className="py-32 px-6 bg-[#02040a] text-center" id="experience">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-3xl md:text-5xl font-serif text-white mb-20 leading-snug"
        >
          What if Red Bull wasn't about <span className="italic text-gray-400">going faster?</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="flex flex-col items-center justify-center space-y-4"
            >
              <span className="text-sm tracking-[0.2em] text-gray-500 line-through decoration-red-900/50">{item.from}</span>
              <span className="text-2xl text-gray-400 font-light">↓</span>
              <span className="text-2xl md:text-3xl font-serif text-white tracking-wide">{item.to}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}