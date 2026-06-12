"use client";
import React from "react";
import { motion } from "framer-motion";

/* Animation */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function SubmissionShowcase() {
  return (
    <div className="min-h-screen bg-[#0f1a1c] text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative py-28 px-6 md:px-20 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1c2b2d] via-black to-[#0f1a1c] opacity-90" />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wide mb-6">
            🎬 BIFF Film Submissions
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            Welcome to the Bhubaneswar International Film Festival — a global
            platform celebrating storytelling, creativity, and cinematic
            excellence.
          </p>
        </motion.div>
      </section>

      {/* ================= INTRO ================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="max-w-6xl mx-auto px-6 md:px-16 py-16"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
          <p className="text-gray-300 leading-relaxed text-lg">
            We invite filmmakers from around the world to submit their films
            across competitive and non-competitive categories including Odia
            Cinema, AI Cinema, International Competition, Indian Panorama,
            Short Films, Documentaries, and Special Sections.
          </p>
        </div>
      </motion.section>

      {/* ================= GUIDELINES ================= */}
      <section className="max-w-6xl mx-auto px-6 md:px-16 pb-20 space-y-10">

        <Guideline
          title="🎞️ General Eligibility"
          items={[
            "Open to filmmakers of all countries",
            "Films completed between Jan 2023 – Dec 2025",
            "No hate, discrimination, or violence",
            "All formats including AI & experimental accepted",
          ]}
        />

        <Guideline
          title="🎬 Odia Cinema"
          items={[
            "Odia language or Odisha-based themes",
            "Open to global filmmakers",
            "DCP or HD required for screening",
          ]}
        />

        <Guideline
          title="🤖 AI Cinema"
          items={[
            "AI-assisted or AI-generated films",
            "AI tools must be disclosed",
            "Human creativity must be acknowledged",
          ]}
        />

        <Guideline
          title="🌍 International Competition"
          items={[
            "Feature films (60+ minutes)",
            "English subtitles required",
            "Premiere preferred",
          ]}
        />

        <Guideline
          title="🎥 Shorts & Documentaries"
          items={[
            "Shorts: up to 30 mins",
            "Docs: up to 90 mins",
            "Student ID required for student films",
          ]}
        />
      </section>

      {/* ================= TERMS ================= */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        variants={fadeUp}
        className="bg-gradient-to-br from-[#1c2b2d] to-black py-20 px-6 md:px-16"
      >
        <div className="max-w-5xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
          <h2 className="text-3xl font-semibold mb-6">
            📜 Terms & Conditions
          </h2>

          <ul className="space-y-3 text-gray-300">
            <li>• Submitter must own rights or have permission</li>
            <li>• BIFF is not responsible for copyright disputes</li>
            <li>• Selected films allow non-commercial screening</li>
            <li>• Films may be screened multiple times</li>
            <li>• Promotional use of posters & clips allowed</li>
            <li>• No screening fees provided</li>
            <li>• Films cannot be withdrawn after selection</li>
            <li>• Shipping cost borne by submitter</li>
            <li>• Rule violations may lead to disqualification</li>
          </ul>
        </div>
      </motion.section>

      {/* ================= CTA ================= */}
     
    </div>
  );
}

/* ================= COMPONENT ================= */

const Guideline = ({ title, items }) => (
  <motion.div
    variants={fadeUp}
    whileHover={{ scale: 1.02 }}
    className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition"
  >
    <h3 className="text-xl font-semibold mb-4">{title}</h3>

    <ul className="space-y-2 text-gray-300">
      {items.map((item, i) => (
        <li key={i}>• {item}</li>
      ))}
    </ul>
  </motion.div>
);