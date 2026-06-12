"use client";
import React from "react";
import { motion } from "framer-motion";
import { Users, Gavel, Award } from "lucide-react";

export default function SelectionJurySection() {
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
      {/* Subtle golden glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/20 via-transparent to-yellow-800/10 pointer-events-none"></div>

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
            <Users className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-wide font-serif bg-gradient-to-r  from-yellow-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
            SELECTION PROCEDURE & COMPETITION STRUCTURE
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Guidelines for film selection, jury composition, and competition regulations.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid  gap-10 text-neutral-300">
          {/* Left Column - Selection Procedure */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Gavel className="w-5 h-5 text-yellow-400" /> Selection Procedure
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2 text-neutral-300">
              <li>A Film Selection Committee, appointed by the Festival Director, will preview all submissions.</li>
              <li>Films not selected for competition may, with consent, be included in appropriate non-competitive sections.</li>
              <li>Committee decisions are final and confidential; no appeals or re-evaluations will be entertained.</li>
              <li>Members of the committee and their immediate family members are ineligible to submit films.</li>
            </ul>
          </motion.div>

          {/* Right Column - Jury Regulations */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.5}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" />  Competition Structure & Jury Regulations
            </h3>

            {/* Jury Composition */}
            <div>
              <h4 className="text-xl font-semibold text-yellow-300 mb-2">7.1 Jury Composition</h4>
              <ul className="list-disc list-inside ml-3 space-y-2 text-neutral-300">
                <li>The International Jury shall comprise a Chairperson and 3–5 eminent members, at least two-thirds of whom will be from outside India.</li>
                <li>A National Jury will evaluate Indian sections, and a NETPAC Jury will adjudge the Best Asian Feature.</li>
              </ul>
            </div>

            {/* Jury Ethics */}
            <div>
              <h4 className="text-xl font-semibold text-yellow-300 mb-2">7.2 Jury Ethics</h4>
              <ul className="list-disc list-inside ml-3 space-y-2 text-neutral-300">
                <li>Jury members must not have any direct connection to the competing films.</li>
                <li>They shall not make public comments, reviews, or statements before official results.</li>
              </ul>
            </div>

            {/* Decision Process */}
            <div>
              <h4 className="text-xl font-semibold text-yellow-300 mb-2">7.3 Decision Process</h4>
              <ul className="list-disc list-inside ml-3 space-y-2 text-neutral-300">
                <li>Jury decisions are based on majority consensus.</li>
                <li>The Festival Director or observers may attend deliberations but cannot vote.</li>
                <li>Jury decisions are final and binding.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
