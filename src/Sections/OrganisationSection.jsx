"use client";
import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function OrganisationSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    }),
  };

  return (
    <section className="relative bg-[#223336] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Subtle gold glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-yellow-900/10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl  font-bold tracking-wide font-serif bg-gradient-to-r  from-yellow-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
            ORGANISATION AND GOVERNANCE
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Structure, collaboration, and leadership that guide BIFF’s vision and mission.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid  gap-12 text-neutral-300">
          {/* Column 1 */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            className="space-y-8 bg-[#131b1c] p-8 rounded-2xl border border-yellow-900/30 shadow-[0_0_20px_rgba(255,215,0,0.08)]"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              1.1 Organizing Authority
            </h3>
            <p className="leading-relaxed text-neutral-300">
              The Bhubaneswar International Film Festival (BIFF) is instituted and organized by
              the Bhubaneswar International Film Festival Committee in collaboration with the
              Department of Culture, Government of Odisha. The festival is conceived as an annual
              celebration of cinema and cultural exchange, aligning with the cultural vision of
              Odisha as an emerging creative hub in India.
            </p>

            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              1.2 Institutional Collaborations
            </h3>
            <p className="leading-relaxed text-neutral-300">
              BIFF works in association with:
            </p>
            <ul className="list-disc list-inside space-y-2 text-neutral-300 ml-3">
              <li>National and international film institutions and industry bodies,</li>
              <li>Cultural foundations, embassies, and consulates,</li>
              <li>Film societies, academies, and universities,</li>
              <li>
                Media and corporate partners that share the vision of promoting global cinematic
                dialogue.
              </li>
            </ul>
          </motion.div>

          {/* Column 2 */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.5}
            className="space-y-8 bg-[#131b1c] p-8 rounded-2xl border border-yellow-900/30 shadow-[0_0_20px_rgba(255,215,0,0.08)]"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3">
              1.3 Governing Council
            </h3>
            <p className="leading-relaxed text-neutral-300">
              A Governing Council comprising eminent film professionals, cultural leaders,
              academics, and industry representatives will:
            </p>
            <ul className="list-disc list-inside space-y-2 text-neutral-300 ml-3">
              <li>Define the artistic direction and thematic vision of the festival,</li>
              <li>Approve the selection committees, juries, and programming framework,</li>
              <li>Oversee compliance with FIAPF International Regulations and ethical guidelines.</li>
            </ul>
            <p className="leading-relaxed text-neutral-300 mt-4">
              The festival’s operations are supervised by a Festival Directorate, led by the
              Festival Director, responsible for programming, logistics, curation, and
              communication.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
