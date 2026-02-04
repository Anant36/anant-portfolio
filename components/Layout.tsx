"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [darkMode, setDarkMode] = useState<boolean | null>(null);

  // Load saved theme
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDarkMode(false);
    }
  }, []);

  // Sync theme
  useEffect(() => {
    if (darkMode === null) return;
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  if (darkMode === null) return null;

  return (
    <div
      className="
        relative min-h-screen overflow-hidden transition-colors duration-700

        bg-gradient-to-b
        from-slate-50 via-white to-slate-100
        text-slate-900

        dark:from-[#020617]
        dark:via-[#020617]
        dark:to-black
        dark:text-white
      "
    >
      {/* 🌌 STARFIELD */}
      <div
        className="
          pointer-events-none fixed inset-0 -z-10 opacity-40
          bg-[radial-gradient(circle_at_20%_20%,#00000012,transparent_40%),
              radial-gradient(circle_at_80%_30%,#00000010,transparent_40%),
              radial-gradient(circle_at_50%_80%,#00000008,transparent_40%)]
          dark:bg-[radial-gradient(circle_at_20%_20%,#ffffff12,transparent_40%),
                   radial-gradient(circle_at_80%_30%,#ffffff10,transparent_40%),
                   radial-gradient(circle_at_50%_80%,#ffffff08,transparent_40%)]
        "
      />

      {/* ☄️ RADAR GLOW */}
      <div
        className="
          pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2
          w-[700px] h-[700px] rounded-full blur-[160px]
          bg-yellow-400/20
          dark:bg-cyan-400/10
        "
      />

      {/* 🧭 HEADER */}
      <header className="fixed top-0 left-0 w-full z-20 backdrop-blur-xl bg-white/70 dark:bg-black/60 border-b border-black/10 dark:border-white/10">
        <div className="flex justify-between items-center px-6 md:px-16 py-4">
          {/* LEFT */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] tracking-[0.45em] text-cyan-500 uppercase">
              Orbital Command
            </span>
            <h1 className="text-2xl md:text-3xl tracking-[0.25em] font-semibold">
              ANANT-01
            </h1>
            <span className="text-[10px] tracking-[0.35em] text-black/40 dark:text-white/40 uppercase">
              Software Systems Engineer
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] tracking-widest text-black/40 dark:text-white/40">
                SYSTEM STATUS
              </span>
              <span className="text-sm text-green-500 tracking-wide">
                ONLINE
              </span>
            </div>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`
                px-8 py-2 rounded-full text-sm tracking-[0.25em] uppercase
                transition-all duration-500
                ${
                  darkMode
                    ? "border border-cyan-400/40 text-cyan-300 shadow-[0_0_25px_#22d3ee60]"
                    : "border border-yellow-400/40 text-yellow-500 shadow-[0_0_25px_#facc1560]"
                }
              `}
            >
              {darkMode ? "ORBIT MODE" : "LAUNCH MODE"}
            </button>
          </div>
        </div>
      </header>

      {/* 📡 SIGNAL BAR */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-6 bg-cyan-400/70"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, delay: i * 0.15, repeat: Infinity }}
          />
        ))}
      </div>

      {/* 🧱 MAIN */}
      <main className="relative pt-32 z-10">{children}</main>
    </div>
  );
}
