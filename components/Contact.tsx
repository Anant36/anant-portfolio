"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 md:px-16
                 bg-gradient-to-b from-background via-background/95 to-background
                 overflow-hidden"
    >
      {/* STAR / HUD BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.04]
        bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)]
        bg-[size:28px_28px]" />

      {/* HEADER */}
      <motion.div
        className="relative z-10 text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <span className="text-xs tracking-widest text-accent uppercase">
          Secure Transmission
        </span>

        <h2 className="font-heading text-3xl md:text-4xl mt-3">
          Contact <span className="text-accent">Mission Control</span>
        </h2>

        <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
          Have an idea, opportunity, or collaboration?  
          Send a signal — I’m always open to new missions.
        </p>
      </motion.div>

      {/* CONSOLE */}
      <motion.div
        className="relative z-10 max-w-3xl mx-auto
                   bg-white/5 backdrop-blur-xl
                   border border-white/10
                   rounded-2xl
                   p-8 md:p-10
                   shadow-[0_0_60px_rgba(0,200,255,0.1)]"
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <form className="grid gap-6">
          <input
            type="text"
            placeholder="Commander Name"
            className="p-4 rounded-lg
                       bg-background/60
                       border border-white/10
                       focus:border-accent focus:outline-none
                       placeholder:text-foreground/40"
          />

          <input
            type="email"
            placeholder="Transmission Email"
            className="p-4 rounded-lg
                       bg-background/60
                       border border-white/10
                       focus:border-accent focus:outline-none
                       placeholder:text-foreground/40"
          />

          <textarea
            rows={4}
            placeholder="Mission Message"
            className="p-4 rounded-lg
                       bg-background/60
                       border border-white/10
                       focus:border-accent focus:outline-none
                       placeholder:text-foreground/40 resize-none"
          />

          <button
            type="submit"
            className="mt-4 px-6 py-3 rounded-lg
                       bg-accent text-background font-medium
                       hover:scale-[1.03]
                       hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]
                       transition-all"
          >
            🚀 Send Transmission
          </button>
        </form>

        {/* FOOTER INFO */}
        <div className="mt-10 pt-6 border-t border-white/10
                        text-sm text-foreground/65 text-center space-y-2">
          <p>📡 anantchouhan46@gmail.com</p>
          <p>🛰️ +91-6267088823</p>
          <p>
            🌍 GitHub —
            <a
              href="https://github.com/Anant36"
              target="_blank"
              className="text-accent hover:underline ml-1"
            >
              Anant36
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
