"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 md:px-20 flex flex-col md:flex-row gap-20
                 bg-gradient-to-b from-black via-slate-950 to-black overflow-hidden"
    >
      {/* HUD GRID */}
      <div className="absolute inset-0 opacity-[0.04]
        bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]
        bg-[size:36px_36px]" />

      {/* LEFT PANEL */}
      <motion.div
        className="relative z-10 max-w-xl p-10
                   bg-white/5 backdrop-blur-2xl
                   border border-cyan-400/20
                   rounded-3xl
                   shadow-[0_0_60px_rgba(34,211,238,0.15)]"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <span className="text-xs tracking-[0.4em] text-cyan-300 uppercase">
          Mission Briefing
        </span>

        <h2 className="font-heading text-4xl md:text-5xl mt-4 mb-8 leading-tight">
          Developer <span className="text-cyan-400">On Board</span>
        </h2>

        <p className="text-lg text-white/80 mb-6 leading-relaxed">
          I’m a <span className="text-cyan-400">Software Engineer & MERN Stack Developer</span>
          crafting scalable web applications designed for performance,
          clarity, and mission-critical reliability.
        </p>

        <p className="text-white/65 leading-relaxed mb-8">
          From authentication systems to full-stack architectures,
          I build interfaces and APIs that feel smooth, fast,
          and engineered — not hacked together.
        </p>

        <div className="border-t border-white/10 pt-4 text-sm text-white/60">
          🛰 <span className="text-white/80">Current Objective:</span> Deliver production-ready
          systems that recruiters remember.
        </div>
      </motion.div>

      {/* RIGHT – HOLOGRAM DISPLAY */}
      <motion.div
        className="relative z-10 flex justify-center items-center md:w-1/2"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* OUTER RING */}
        <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full
                        border border-cyan-400/30
                        shadow-[0_0_80px_rgba(34,211,238,0.25)]
                        animate-spin-slow">

          {/* INNER RING */}
          <div className="absolute inset-6 rounded-full
                          border border-cyan-400/40
                          animate-spin-reverse" />

          {/* CORE */}
          <div className="absolute inset-16 rounded-full
                          bg-gradient-to-br from-cyan-400/30 to-indigo-500/20
                          backdrop-blur-xl
                          shadow-[0_0_60px_rgba(99,102,241,0.45)]
                          flex items-center justify-center">

            <span className="text-center text-cyan-300 tracking-widest text-sm">
              SYSTEM<br />ONLINE
            </span>
          </div>

          {/* SCAN LINE */}
          <div className="absolute inset-0 rounded-full
                          bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent
                          animate-scan" />
        </div>
      </motion.div>
    </section>
  );
}
