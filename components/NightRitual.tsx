"use client";
import { motion } from "framer-motion";

const steps = [
  { 
    num: "01", 
    title: "UNPLUG", 
    desc: "Disconnect from the noise. The day is done.",
    time: "10:00 PM"
  },
  { 
    num: "02", 
    title: "POUR", 
    desc: "Pour over ice. Savor the deep, restorative botanicals.",
    time: "10:15 PM"
  },
  { 
    num: "03", 
    title: "DRIFT", 
    desc: "Let the world go quiet. You are officially off the clock.",
    time: "10:30 PM"
  },
];

export default function NightRitual() {
  return (
    <section className="py-40 px-6 bg-[#02040a] relative overflow-hidden" id="ritual">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1a2b4c] rounded-full blur-[120px] opacity-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-24 text-center">
          <h2 className="text-sm tracking-[0.3em] text-gray-400 mb-4 uppercase">The Sequence</h2>
          <p className="text-4xl md:text-5xl font-serif text-white">The Night Ritual</p>
        </div>
        
        <div className="relative">
          {/* Static Background Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />

          <div className="flex flex-col gap-20">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Center Node (Dot) */}
                <div className="absolute left-[27px] md:left-1/2 -translate-x-1/2 w-[11px] h-[11px] rounded-full bg-[#02040a] border-2 border-gray-500 z-10 flex items-center justify-center">
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="w-[5px] h-[5px] bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]" 
                  />
                </div>

                {/* Content */}
                <div className={`pl-16 md:pl-0 w-full md:w-1/2 ${
                  i % 2 === 0 ? "md:pl-16 text-left" : "md:pr-16 md:text-right"
                }`}>
                  <div className="flex items-center gap-4 mb-2 md:inline-flex md:w-full">
                    <span className={`text-sm tracking-[0.2em] text-[#8fa3c2] font-mono ${
                      i % 2 !== 0 && "md:ml-auto md:order-2"
                    }`}>
                      {step.time}
                    </span>
                    <span className={`text-xs tracking-[0.3em] text-gray-600 ${
                      i % 2 !== 0 && "md:order-1"
                    }`}>
                      — STEP {step.num}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl tracking-widest text-white font-light mb-4 uppercase drop-shadow-md">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 font-serif text-lg leading-relaxed max-w-sm">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}