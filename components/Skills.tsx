"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend Systems",
    items: ["React.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
  },
  {
    category: "Backend Systems",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    category: "Database Core",
    items: ["MongoDB"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "Postman", "VS Code", "Netlify"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 px-6 md:px-14 overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-indigo-950 to-black" />
      <div className="absolute top-0 left-1/4 w-[480px] h-[480px] bg-cyan-400/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[480px] bg-purple-400/10 blur-[140px] rounded-full" />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <p className="uppercase tracking-[0.35em] text-white/50 text-xs mb-3">
          Ship Systems
        </p>
        <h2 className="font-heading text-4xl md:text-5xl text-white">
          Skills & Tech Stack
        </h2>
      </motion.div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.7 }}
            whileHover={{ y: -6 }}
            className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 hover:border-cyan-400/40 transition-all"
          >
            {/* HUD LABEL */}
            <span className="absolute top-4 right-4 text-[10px] tracking-widest text-white/40">
              ACTIVE
            </span>

            <h3 className="font-heading text-xl text-white mb-5">
              {skill.category}
            </h3>

            <ul className="flex flex-wrap gap-3">
              {skill.items.map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ scale: 1.08 }}
                  className="px-4 py-1.5 rounded-full text-sm border border-cyan-400/30 text-cyan-300 bg-cyan-400/5 backdrop-blur-md"
                >
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* GLOW */}
            <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition pointer-events-none shadow-[0_0_45px_#22d3ee20]" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
