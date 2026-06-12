import React from 'react'
import { motion } from "framer-motion";
function AwardsAndCompetitions() {
  return (
     <section className="relative bg-[#0b0b0d] text-yellow-100 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-transparent to-black pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide text-yellow-400 drop-shadow-lg">
            AWARDS & COMPETITIONS
          </h1>

          <div className="mt-6 max-w-4xl mx-auto text-lg md:text-xl leading-relaxed text-yellow-200">
            <p>
              The Bhubaneswar International Film Festival (BIFF) honours cinematic
              excellence across diverse categories, celebrating creativity,
              innovation, culture, and global storytelling.
            </p>
            <p className="mt-4">
              Rooted in Odisha’s heritage and inspired by world cinema, BIFF’s
              awards recognize artistic brilliance, technical mastery, and
              transformative narratives.
            </p>
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="origin-left my-16 h-[2px] bg-gradient-to-r from-yellow-700 via-yellow-400 to-transparent"
        />

        {/* Odia Cinema Award Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-14 items-start"
        >
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-yellow-400">
              THE AWARD FOR ODIA CINEMA
            </h2>

            <p className="italic text-yellow-300 mt-3 text-lg">
              “Celebrating the Soul of Odisha through Cinema”
            </p>

            <p className="mt-6 text-yellow-200 leading-relaxed">
              The Odia Cinema Award is dedicated exclusively to filmmakers who
              carry forward the legacy of Odisha’s storytelling tradition.
            </p>

            <p className="mt-4 text-yellow-200 leading-relaxed">
              From the ancient rhythm of Odissi dance to the spiritual aura of
              temple architecture, Odia cinema reflects a cultural lineage that
              BIFF proudly upholds.
            </p>
          </div>

          {/* Right Content – Awards List */}
          <div className="bg-[#121214] border border-yellow-800 rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">
              Awards Under This Category
            </h3>

            <ul className="space-y-3 text-yellow-200">
              {[
                "Best Odia Feature Film",
                "Best Director – Odia Cinema",
                "Best Actor / Actress",
                "Best Cinematography",
                "Best Editing",
                "Best Screenplay & Dialogue",
                "Best Music & Sound Design",
                "Special Jury Mention – Odia Film",
              ].map((award, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 hover:text-yellow-300 transition"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-yellow-400" />
                  {award}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Closing Statement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center max-w-5xl mx-auto text-yellow-300 text-lg leading-relaxed"
        >
          The BIFF Award represents the promotion of the Odia language, culture,
          folklore, and identity; recognizes both emerging and established Odia
          filmmakers; preserves Odisha’s cinematic heritage; and encourages
          global visibility for Odia films.
        </motion.p>
      </div>
    </section>
  )
}

export default AwardsAndCompetitions