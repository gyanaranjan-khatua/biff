"use client";
import React from "react";
import { motion } from "framer-motion";

// Import posters from assets
import silentEchoes from "../assets/p1.jpg";
import vanishingVoices from "../assets/p1.jpg";
import rootsAndRhythms from "../assets/p1.jpg";

const movies = [
  {
    title: "Silent Echoes",
    author: "Rohini Das",
    year: 2025,
    category: "Feature Film",
    poster: silentEchoes,
    description:
      "A moving exploration of a forgotten tribal language through the eyes of its last speaker.",
  },
  {
    title: "Vanishing Voices",
    author: "Amit Kumar",
    year: 2024,
    category: "Documentary",
    poster: vanishingVoices,
    description:
      "Capturing the dying dialects and oral traditions that define India's cultural roots.",
  },
  {
    title: "Roots and Rhythms",
    author: "Lina George",
    year: 2025,
    category: "Short Film",
    poster: rootsAndRhythms,
    description:
      "A lyrical journey into India’s indigenous music and stories told in rare native tongues.",
  },
];

export default function UnheardIndia() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, delay },
    }),
  };

  return (
    <section className="relative bg-[#223336] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Animated Golden Grid Background */}
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8 gap-4 pointer-events-none">
        {Array.from({ length: 64 }).map((_, idx) => (
          <motion.div
            key={idx}
            className="border border-yellow-900/30"
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              repeatType: "mirror",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Heading with multi-color shimmer */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          custom={0.1}
        >
          <h2 className="text-4xl md:text-5xl font-bold py-5 tracking-wide relative inline-block multi-shimmer">
            Unheard India: Rare Language Films
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-2xl mx-auto">
            Showcasing India’s forgotten languages and unseen stories from the heartlands.
          </p>
        </motion.div>

        {/* Movie Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
          {movies.map((movie, idx) => (
            <motion.div
              key={movie.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.1)] overflow-hidden relative group hover:shadow-[0_0_40px_rgba(255,215,0,0.3)] transition-shadow duration-500"
            >
              {/* Poster with Hover Overlay */}
              <div className="relative overflow-hidden">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay sliding from bottom */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-black/75 flex flex-col justify-center items-center text-center p-4"
                >
                  <p className="text-yellow-300 text-sm italic mb-2">{movie.description}</p>
                  <p className="text-neutral-200 text-sm">
                    {movie.category} • {movie.year}
                  </p>
                </motion.div>
              </div>

              {/* Movie Info */}
              <div className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-yellow-400">{movie.title}</h3>
                <p className="text-neutral-300">By: {movie.author}</p>
                <button className="mt-4 w-full bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-[#0b0b0d] py-2 rounded-full font-semibold shadow-lg hover:shadow-[0_0_15px_rgb(255,223,0)] transition-all duration-300">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Multi-color shimmer CSS */}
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
          animation: multiShimmer 3s linear infinite;
        }

        @keyframes multiShimmer {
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
