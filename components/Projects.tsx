"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
};

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          "https://api.github.com/users/Anant36/repos?per_page=100",
          { headers: { Accept: "application/vnd.github+json" } }
        );

        if (!res.ok) throw new Error("GitHub API error");

        const data: Repo[] = await res.json();
        const workingRepos = data.filter(
          (repo) => !repo.fork && !repo.archived
        );

        setRepos(workingRepos);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section
      id="projects"
      className="relative py-28 px-6 md:px-14 overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-950 via-black to-black" />
      <div className="absolute -top-40 left-1/3 w-[500px] h-[500px] bg-cyan-400/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-400/10 blur-[140px] rounded-full" />

      {/* TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <p className="uppercase tracking-[0.35em] text-white/50 text-xs mb-3">
          Mission Payload
        </p>
        <h2 className="font-heading text-4xl md:text-5xl text-white">
          Projects
        </h2>
      </motion.div>

      {/* STATES */}
      {loading && (
        <p className="text-center text-white/60">
          Scanning repositories...
        </p>
      )}

      {error && (
        <p className="text-center text-red-400">
          Mission failed. Unable to load modules.
        </p>
      )}

      {/* GRID */}
      {!loading && !error && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {repos.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="relative group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 hover:border-cyan-400/40 transition-all"
            >
              {/* HUD CORNER */}
              <span className="absolute top-3 right-3 text-[10px] text-white/40 tracking-widest">
                MODULE
              </span>

              <h3 className="font-heading text-xl text-white mb-2">
                {repo.name}
              </h3>

              <p className="text-sm text-white/70 mb-5 leading-relaxed">
                {repo.description || "No description available."}
              </p>

              {repo.language && (
                <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs tracking-wide border border-cyan-400/30 text-cyan-300">
                  {repo.language}
                </span>
              )}

              <div className="flex gap-4 mt-4">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-sm rounded-full border border-white/20 text-white hover:border-white hover:bg-white hover:text-black transition"
                >
                  GitHub
                </a>

                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm rounded-full bg-yellow-400 text-black hover:scale-105 transition"
                  >
                    Live
                  </a>
                )}
              </div>

              {/* GLOW ON HOVER */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none shadow-[0_0_40px_#22d3ee25]" />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
