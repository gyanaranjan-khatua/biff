"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Film,
  Globe,
  Cpu,
  Flag,
  Camera,
  Upload,
  CreditCard,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const Section = ({ icon: Icon, title, children }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="relative bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 md:p-10 shadow-[0_0_40px_rgba(255,215,0,0.08)]"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3 rounded-xl bg-yellow-500/10">
        <Icon className="w-7 h-7 text-yellow-400" />
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold text-yellow-400">
        {title}
      </h2>
    </div>
    <div className="text-stone-300 leading-relaxed space-y-4">
      {children}
    </div>
  </motion.div>
);

export default function GuideLines() {
  return (
    <section className="relative bg-[#0e1c1f] text-white py-24 px-6 md:px-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-400/10 blur-[120px] rounded-full" />

      {/* Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="relative z-10 text-center max-w-4xl mx-auto mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-amber-200 to-yellow-500 bg-clip-text text-transparent mb-6">
          BIFF Film Submission Portal
        </h1>
        <p className="text-stone-300 text-lg">
          Welcome to the Bhubaneswar International Film Festival (BIFF).
          Filmmakers from across the globe are invited to submit films across
          competitive and curated sections celebrating cinematic excellence.
        </p>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto space-y-16">

        {/* Entry Guidelines */}
        <Section icon={Film} title="General Entry Guidelines">
          <ul className="list-disc pl-6 space-y-2">
            <li>Open to filmmakers of all countries and nationalities.</li>
            <li>Films completed between Jan 2023 – Dec 2025 are eligible.</li>
            <li>No hate speech, discrimination, or unjustified violence.</li>
            <li>
              Accepted formats include fiction, documentary, animation,
              experimental, hybrid, and AI-generated films.
            </li>
          </ul>
        </Section>

        {/* Categories */}
        <Section icon={Globe} title="Category Eligibility">
          <div className="space-y-4">
            <p>
              <strong className="text-yellow-400">Odia Cinema:</strong> Odia
              language films or Odisha-rooted themes. DCP / HD mandatory.
            </p>
            <p>
              <strong className="text-yellow-400">AI Cinema:</strong> Films made
              wholly or partially using AI. AI tools, datasets, and human
              involvement must be disclosed.
            </p>
            <p>
              <strong className="text-yellow-400">
                International Competition:
              </strong>{" "}
              Feature films (60+ minutes), English subtitles required, premiere
              status preferred.
            </p>
            <p>
              <strong className="text-yellow-400">Indian Panorama:</strong> Films
              produced in India, not previously broadcast on TV/OTT.
            </p>
            <p>
              <strong className="text-yellow-400">
                Short Films & Documentaries:
              </strong>{" "}
              Shorts up to 30 mins, Documentaries up to 90 mins. Student ID
              required for student films.
            </p>
          </div>
        </Section>

        {/* Technical */}
        <Section icon={Camera} title="Technical Requirements">
          <ul className="list-disc pl-6 space-y-2">
            <li>Preferred formats: DCP, MOV, MP4, ProRes.</li>
            <li>English subtitles mandatory for all non-English films.</li>
            <li>Trailer & poster required for promotion.</li>
            <li>
              Press kit required: synopsis, director bio, stills, credits.
            </li>
          </ul>
        </Section>

        {/* Submission */}
        <Section icon={Upload} title="Submission Process">
          <ul className="list-disc pl-6 space-y-2">
            <li>Submit via BIFF Online Submission Form.</li>
            <li>FilmFreeway submissions accepted.</li>
            <li>Email submissions are not accepted for entries.</li>
          </ul>
        </Section>

        {/* Fees */}
        <Section icon={CreditCard} title="Entry Fees">
          <ul className="list-disc pl-6 space-y-2">
            <li>Odia Cinema: Free</li>
            <li>AI Cinema: ₹300 / $10</li>
            <li>Shorts & Documentary: ₹300 / $10</li>
            <li>Indian Panorama (Feature): ₹500 / $15</li>
            <li>International Competition: ₹1000 / $25</li>
          </ul>
          <p className="italic text-stone-400 mt-4">
            All entry fees are non-refundable.
          </p>
        </Section>
      </div>
    </section>
  );
}
