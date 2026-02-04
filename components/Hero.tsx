"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen px-6 md:px-28 flex items-center overflow-hidden text-white">

      {/* DEEP SPACE BACKGROUND */}
      <div className="absolute inset-0 -z-30 bg-gradient-to-b from-[#020617] via-[#020b2d] to-black" />

      {/* STAR FIELD */}
      <div
        className="absolute inset-0 -z-20 opacity-[0.35]
        bg-[radial-gradient(circle_at_1px_1px,#ffffff,transparent_0)]
        bg-[size:26px_26px]"
      />

      {/* NEON ENGINE GLOW */}
      <div className="absolute -top-56 -left-56 w-[700px] h-[700px] bg-cyan-500/20 rounded-full blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[180px]" />

      {/* HUD GRID */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]
        bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
        bg-[size:90px_90px]"
      />

      {/* COCKPIT FRAME */}
      <div className="absolute inset-6 border border-white/10 rounded-3xl pointer-events-none" />

      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-28 items-center">

        {/* LEFT CONTROL PANEL */}
        <motion.div
          className="max-w-xl space-y-10 relative
                     p-10 rounded-3xl
                     bg-black/40 backdrop-blur-xl
                     border border-white/15
                     shadow-[0_0_80px_rgba(0,255,255,0.12)]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* STATUS BAR */}
          <div className="flex items-center justify-between text-xs tracking-widest text-cyan-300/70">
            <span>MISSION STATUS</span>
            <span className="text-green-400 animate-pulse">● ONLINE</span>
          </div>

          {/* NAME */}
          <h1 className="font-heading text-6xl md:text-8xl font-extrabold leading-[0.95]">
            ANANT <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300">
              CHOUHAN
            </span>
          </h1>

          {/* ROLE */}
          <p className="text-2xl leading-relaxed text-white/80">
            Software Developer operating inside the cockpit —
            crafting <span className="text-white font-semibold">scalable, mission-critical</span>{" "}
            web systems using the MERN stack.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex gap-6 pt-6">
            <Link
              href="#projects"
              className="px-10 py-5 rounded-xl
                         bg-gradient-to-r from-cyan-400 to-purple-400
                         text-black font-bold tracking-wide
                         hover:scale-105 transition
                         shadow-[0_0_40px_rgba(80,200,255,0.5)]"
            >
              VIEW MISSIONS
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-xl
                         border border-white/40
                         text-white font-semibold
                         hover:bg-white hover:text-black
                         transition"
            >
              RESUME
            </a>
          </div>

          {/* SYSTEM INFO */}
          <div className="pt-6 border-t border-white/10 text-xs tracking-widest text-white/50">
            SYSTEMS · FULL-STACK · MERN · DEPLOYMENT READY
          </div>

          {/* HUD CORNERS */}
          <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-cyan-400/60" />
          <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-cyan-400/60" />
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-cyan-400/60" />
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-cyan-400/60" />
        </motion.div>

        {/* RIGHT COCKPIT VIEW */}
        <motion.div
          className="hidden md:flex justify-center relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          {/* RADAR RINGS */}
          <div className="absolute w-[520px] h-[520px] rounded-full border border-cyan-400/20 animate-spin-slow" />
          <div className="absolute w-[420px] h-[420px] rounded-full border border-purple-400/20 animate-spin-reverse-slow" />

          {/* MAIN VISUAL */}
          <Image
            src="/hi.png"
            alt="Navigation Core"
            width={460}
            height={460}
            priority
            className="opacity-95 drop-shadow-[0_0_60px_rgba(120,120,255,0.45)]"
          />
        </motion.div>

      </div>
    </section>
  );
}
