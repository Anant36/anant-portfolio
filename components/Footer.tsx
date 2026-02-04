"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="relative mt-32 py-20 px-6 md:px-16
                 bg-gradient-to-t from-background via-background/95 to-transparent
                 overflow-hidden"
    >
      {/* STAR FIELD */}
      <div
        className="absolute inset-0 opacity-[0.05]
        bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]
        bg-[size:26px_26px]"
      />

      {/* CONTENT */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto text-center
                   bg-white/5 backdrop-blur-xl
                   border border-white/10
                   rounded-2xl
                   p-8 md:p-10
                   shadow-[0_0_40px_rgba(0,200,255,0.08)]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* STATUS */}
        <p className="text-xs tracking-widest text-accent uppercase mb-3">
          Mission Status
        </p>

        <h3 className="font-heading text-xl md:text-2xl">
          Transmission Complete
        </h3>

        <p className="mt-4 text-sm text-foreground/70">
          Thanks for exploring my portfolio.  
          If you’d like to collaborate, the signal is always open.
        </p>

        {/* LINKS */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm">
          <a
            href="https://linkedin.com/in/anantchouhan"
            target="_blank"
            className="hover:text-accent transition-colors"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Anant36"
            target="_blank"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="hover:text-accent transition-colors"
          >
            Resume
          </a>
        </div>

        {/* DIVIDER */}
        <div className="mt-10 h-px w-full bg-white/10" />

        {/* COPYRIGHT */}
        <p className="mt-6 text-xs text-foreground/50">
          © 2026 Anant Chouhan · All Rights Reserved
        </p>
      </motion.div>
    </footer>
  );
}
