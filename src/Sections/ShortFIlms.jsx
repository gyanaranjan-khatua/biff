"use client";
import React from "react";
import { motion } from "framer-motion";

const shortFilmAwards = [
  "Best Short Fiction Film",
  "Best Director – Short Film",
  "Best Screenplay / Concept",
  "Best Experimental Short",
  "Special Jury Mention",
];

const documentaryAwards = [
  "Best Documentary Film",
  "Best Documentary (Social / Cultural Focus)",
  "Best Director – Documentary",
  "Special Mention – Documentary Excellence",
];

const jurySpecialAwards = [
  "Jury Special Mention – Performance",
  "Jury Special Mention – Direction",
  "Jury Special Mention – Artistic Brilliance",
  "Exceptional Contribution to Independent Cinema",
  "Youth Achievement Award",
  "Innovative Film Language Award",
];

function ShortFilms() {
  return (
    <section className="relative bg-[#1b2c30] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-4 pointer-events-none">
        {Array.from({ length: 64 }).map((_, idx) => (
          <motion.div
            key={idx}
            className="border border-yellow-900/20"
            animate={{ opacity: [0.07, 0.22, 0.07] }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "mirror",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-24">
        {/* Short Films & Documentaries */}
        <div>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold py-4 multi-shimmer">
              Short Films & Documentaries
            </h2>
            <p className="text-neutral-300 mt-4 text-lg italic">
              “Voices That Inspire, Question, and Transform”
            </p>
            <p className="text-neutral-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              This category honours powerful storytelling in compact formats,
              celebrating bold ideas, emerging voices, and socially relevant
              cinema that challenges perspectives and sparks conversation.
            </p>
          </motion.div>

          {/* Two Column Awards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Short Film Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-[#111113] border border-yellow-900/35 rounded-2xl p-8
                         shadow-[0_0_25px_rgba(255,215,0,0.1)]"
            >
              <h3 className="text-2xl font-serif text-yellow-400 mb-6">
                Short Film Awards
              </h3>
              <ul className="space-y-4">
                {shortFilmAwards.map((award, idx) => (
                  <li key={idx} className="text-neutral-300">
                    <span className="text-yellow-300">•</span> {award}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Documentary Awards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="bg-[#111113] border border-yellow-900/35 rounded-2xl p-8
                         shadow-[0_0_25px_rgba(255,215,0,0.1)]"
            >
              <h3 className="text-2xl font-serif text-yellow-400 mb-6">
                Documentary Awards
              </h3>
              <ul className="space-y-4">
                {documentaryAwards.map((award, idx) => (
                  <li key={idx} className="text-neutral-300">
                    <span className="text-yellow-300">•</span> {award}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Purpose */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 bg-[#111113] border border-yellow-900/30 rounded-2xl p-8
                       shadow-[0_0_25px_rgba(255,215,0,0.12)]"
          >
            <h4 className="text-xl font-serif text-yellow-400 mb-4">
              Purpose
            </h4>
            <p className="text-neutral-300 leading-relaxed">
              To celebrate emerging talent, new perspectives, bold ideas, and
              socially relevant cinema—empowering storytellers who push creative
              boundaries in shorter and documentary formats.
            </p>
          </motion.div>
        </div>

        {/* Jury Special Awards */}
        <div>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold py-4 multi-shimmer">
              Jury Special Awards
            </h2>
            <p className="text-neutral-300 mt-4 text-lg italic">
              “Honouring Distinction Beyond Categories”
            </p>
            <p className="text-neutral-400 mt-6 max-w-3xl mx-auto leading-relaxed">
              These awards recognize exceptional achievements that transcend
              standard competition categories—honouring films and creators whose
              spirit, impact, and innovation defy conventional boundaries.
            </p>
          </motion.div>

          {/* Jury Awards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {jurySpecialAwards.map((award, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="bg-[#111113] border border-yellow-900/40 rounded-xl px-6 py-5
                           shadow-[0_0_20px_rgba(255,215,0,0.08)]
                           hover:shadow-[0_0_30px_rgba(255,215,0,0.25)]
                           transition-all duration-500"
              >
                <h3 className="text-yellow-300 text-lg font-semibold tracking-wide">
                  {award}
                </h3>
              </motion.div>
            ))}
          </div>

          {/* Why Jury Special Awards Matter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 bg-[#111113] border border-yellow-900/30 rounded-2xl p-8
                       shadow-[0_0_25px_rgba(255,215,0,0.12)]"
          >
            <h4 className="text-xl font-serif text-yellow-400 mb-4">
              Why Jury Special Awards Matter
            </h4>
            <p className="text-neutral-300 leading-relaxed italic">
              Because cinema is not always defined by categories—some films carry
              a spirit that deserves recognition beyond boundaries.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Shimmer Effect */}
      <style jsx>{`
        .multi-shimmer {
          background: linear-gradient(
            90deg,
            #6b4e00,
            #d4af37,
            #fff4b0,
            #d4af37,
            #6b4e00
          );
          background-size: 300% auto;
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          animation: shimmer 3s linear infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
          100% {
            background-position: 0% center;
          }
        }
      `}</style>
    </section>
  );
}

export default ShortFilms;
