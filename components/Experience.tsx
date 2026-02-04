"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "MERN Stack Intern",
    company: "Swasti Solution",
    duration: "Mar 2024 – Jun 2024",
    details:
      "Built full-stack applications using MERN stack, designed REST APIs, and integrated secure JWT authentication.",
  },
];

const education = [
  {
    degree: "B.E. Computer Science & IT",
    institute: "Acropolis Institute of Technology & Research",
    duration: "2020 – 2024",
  },
  {
    degree: "Diploma in Engineering",
    institute: "Ujjain Polytechnic College",
    duration: "2019 – 2020",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-32 px-6 md:px-16
                 bg-gradient-to-b from-background via-background/95 to-background
                 overflow-hidden"
    >
      {/* HUD GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-[0.05]
        bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),
             linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)]
        bg-[size:40px_40px]"
      />

      {/* HEADER */}
      <motion.div
        className="relative z-10 text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
      >
        <span className="text-xs tracking-widest text-accent uppercase">
          Mission Log
        </span>

        <h2 className="font-heading text-3xl md:text-4xl mt-3">
          Experience & <span className="text-accent">Training</span>
        </h2>

        <p className="mt-4 text-foreground/70 max-w-xl mx-auto">
          A timeline of missions completed and systems mastered during my
          journey as a software engineer.
        </p>
      </motion.div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto grid md:grid-cols-2 gap-14">
        
        {/* EXPERIENCE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-2xl mb-8 flex items-center gap-2">
            🛰️ Active Mission
          </h3>

          {experiences.map((exp, i) => (
            <div
              key={i}
              className="mb-8 p-6 rounded-xl
                         bg-white/5 backdrop-blur-lg
                         border border-white/10
                         shadow-[0_0_30px_rgba(0,200,255,0.08)]"
            >
              <h4 className="font-heading text-xl">
                {exp.role}
              </h4>

              <p className="text-sm text-accent mt-1">
                {exp.company} • {exp.duration}
              </p>

              <p className="mt-4 text-foreground/75 leading-relaxed">
                {exp.details}
              </p>
            </div>
          ))}
        </motion.div>

        {/* EDUCATION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-2xl mb-8 flex items-center gap-2">
            🎓 Training Records
          </h3>

          {education.map((edu, i) => (
            <div
              key={i}
              className="mb-6 p-6 rounded-xl
                         bg-white/5 backdrop-blur-lg
                         border border-white/10"
            >
              <h4 className="font-heading text-lg">
                {edu.degree}
              </h4>

              <p className="mt-2 text-sm text-foreground/70">
                {edu.institute}
              </p>

              <p className="text-xs text-accent mt-1">
                {edu.duration}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
