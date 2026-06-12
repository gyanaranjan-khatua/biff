"use client";
import React from "react";
import { motion } from "framer-motion";

const awards = [
  "Best Indian Feature Film",
  "Best Director – Indian Panorama",
  "Best Actor / Actress (Indian)",
  "Best Film on Social Impact",
  "Best Regional Language Film",
  "Special Jury Mention – Indian Panorama",
];

function IndianPanorama() {
  return (
    <section className="relative bg-[#1e2f33] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Subtle Animated Grid Background */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-4 pointer-events-none">
        {Array.from({ length: 64 }).map((_, idx) => (
          <motion.div
            key={idx}
            className="border border-yellow-900/25"
            animate={{ opacity: [0.08, 0.25, 0.08] }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "mirror",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold py-4 tracking-wide multi-shimmer">
            Indian Panorama
          </h2>
          <p className="text-neutral-300 mt-4 text-lg italic">
            “A Tribute to the Diversity of Indian Cinema”
          </p>

          <p className="text-neutral-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            This section celebrates the best of Indian filmmaking across
            languages, genres, and cultures—honouring stories that reflect
            India’s social fabric, artistic depth, and cinematic innovation.
          </p>
        </motion.div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {awards.map((award, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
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

        {/* What This Section Represents */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#111113] border border-yellow-900/30 rounded-2xl p-8
                     shadow-[0_0_25px_rgba(255,215,0,0.12)]"
        >
          <h3 className="text-2xl font-serif text-yellow-400 mb-4">
            What This Section Represents
          </h3>
          <p className="text-neutral-300 leading-relaxed">
            Indian Panorama represents <span className="text-yellow-300">unity in diversity through film</span>,
            celebrating national excellence in cinematic craft and vision.
            It promotes regional and independent Indian cinema, giving voice
            to stories that define India’s cultural, social, and emotional
            landscape.
          </p>
        </motion.div>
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

export default IndianPanorama;
