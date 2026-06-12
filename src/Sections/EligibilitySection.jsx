"use client";
import React from "react";
import { motion } from "framer-motion";
import { FileCheck2, Upload, Award } from "lucide-react";

export default function EligibilitySection() {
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
      {/* Subtle gold lighting effect */}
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
            <FileCheck2 className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-wide font-serif bg-gradient-to-r  from-yellow-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
            ELIGIBILITY AND ENTRY CONDITIONS
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Guidelines for participation and submission to the Bhubaneswar International Film Festival.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-10 text-neutral-300">
          {/* Left Column */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            {/* Film Criteria */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3">Film Criteria</h3>
              <ul className="list-disc list-inside space-y-2 ml-3">
                <li>Fictional feature films with a minimum runtime of 60 minutes.</li>
                <li>Completion dates between <span className="text-yellow-300">1st September 2024</span> and <span className="text-yellow-300">14th August 2025</span>.</li>
                <li>Films not theatrically released or available on TV/OTT/Web in India.</li>
                <li>Indian Premiere status is mandatory; World/International/Asian Premieres are prioritized.</li>
              </ul>
            </div>

            {/* Language and Subtitles */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3"> Language and Subtitles</h3>
              <p>
                All films must be screened in their original language and accompanied by{" "}
                <span className="text-yellow-300 font-medium">English subtitles</span>.
              </p>
            </div>

            {/* Co-Production Clause */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3"> Co-Production Clause</h3>
              <p>
                For international co-productions, at least one producer or entity must legally possess
                the authority to submit the film and accept festival awards.
              </p>
            </div>

            {/* Recognition */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" /> Recognition and Obligations
              </h3>
              <p>
                Awarded films must include the{" "}
                <span className="text-yellow-300">official BIFF Award logo</span> and mention in all
                future screenings, credits, and promotional materials.
              </p>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.5}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            {/* Submission Process */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
                <Upload className="w-5 h-5 text-yellow-400" />  Submission Process
              </h3>
              <ul className="list-disc list-inside space-y-2 ml-3">
                <li>All submissions must be made via the <span className="text-yellow-300">BIFF Online Entry Portal</span>.</li>
                <li>Submission deadline: <span className="text-yellow-300 font-medium">14 August 2025</span>.</li>
                <li>A film can be submitted to multiple sections with separate entry forms.</li>
                <li>Final categorization lies with the <span className="text-yellow-300">Selection Committee</span>.</li>
              </ul>
            </div>

            {/* Format and Delivery */}
            <div>
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3"> Format and Delivery</h3>
              <p className="mb-3">Selected films must provide the following formats:</p>
              <ul className="list-disc list-inside space-y-2 ml-3">
                <li>DCP (2K) for official festival screening</li>
                <li>MP4 / MOV / QuickTime ProRes backup files</li>
                <li>HD downloadable screeners for jury evaluation</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
