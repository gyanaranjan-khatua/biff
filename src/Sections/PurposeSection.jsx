"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function PurposeSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    }),
  };

  return (
    <section className="relative bg-[#131b1c] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Subtle gold gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-yellow-900/10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <Star className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-wide font-serif bg-gradient-to-r  from-yellow-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
            PURPOSE, PHILOSOPHY, AND VISION
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            The spirit that guides the Bhubaneswar International Film Festival.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid  gap-12 text-neutral-300">
          {/* Left Column */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            className="space-y-8 bg-[#223336] p-8 rounded-2xl border border-yellow-900/30 shadow-[0_0_20px_rgba(255,215,0,0.08)]"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              2.1 Core Philosophy
            </h3>
            <p className="leading-relaxed text-neutral-300">
              The Bhubaneswar International Film Festival (BIFF) is envisioned as a platform for
              dialogue and discovery — where art, culture, and storytelling merge to reflect the
              pulse of global humanity.
            </p>
            <p className="leading-relaxed text-neutral-300">
              BIFF aims to nurture cinematic creativity, cultural exchange, and critical discourse,
              redefining Bhubaneswar as a cinematic destination connecting Odisha to the world.
            </p>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              2.2 Objectives
            </h3>
            <p className="leading-relaxed text-neutral-300">
              BIFF’s objectives are to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-neutral-300 ml-3">
              <li>Promote the art and spirit of cinema as a unifying cultural force.</li>
              <li>Encourage independent voices and innovative expressions from across the globe.</li>
              <li>
                Provide a global showcase for filmmakers, especially from Asia, South Asia, and
                indigenous cultures.
              </li>
              <li>
                Enhance professional networking between filmmakers, critics, academicians, and
                audiences.
              </li>
              <li>
                Cultivate Odisha’s identity as a film-friendly state and cultural gateway to the East.
              </li>
            </ul>
          </motion.div>

          {/* Right Column */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.5}
            className="space-y-8 bg-[#223336] p-8 rounded-2xl border border-yellow-900/30 shadow-[0_0_20px_rgba(255,215,0,0.08)]"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              2.3 Core Spirit of BIFF
            </h3>
            <p className="leading-relaxed text-neutral-300">
              BIFF believes that cinema transcends borders, representing the soul of human
              experience. The festival embraces diversity — of form, content, and ideology — and
              celebrates both mainstream excellence and experimental brilliance that challenge
              cinematic norms.
            </p>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              2.4 Thematic and Competitive Focus
            </h3>
            <p className="leading-relaxed text-neutral-300">
              The flagship section <span className="italic text-yellow-300">“Record of life and time”</span> is designed to
              honour films that redefine cinematic language, technique, and narrative form —
              blending artistic truth, technological exploration, and human sensitivity to view the
              world, life, and self, and to record it in a newly invented form of cinema.
            </p>
            <p className="leading-relaxed text-neutral-300">
              This section bridges the classical with the contemporary — honouring both young
              creators and established masters who push cinematic boundaries.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
