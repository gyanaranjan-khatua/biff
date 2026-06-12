import React from "react";
import { motion } from "framer-motion";

function AwardForAiCinema() {
  return (
    <section className="relative bg-[#0b0b0d] text-yellow-100 overflow-hidden">
      {/* AI Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-purple-900/10 to-black pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-24">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-cyan-400 tracking-wide drop-shadow-lg">
            THE AWARD FOR AI CINEMA
          </h2>

          <p className="mt-4 italic text-cyan-300 text-lg">
            “Honouring the Future of Storytelling”
          </p>

          <p className="mt-6 max-w-4xl mx-auto text-lg text-yellow-200 leading-relaxed">
            BIFF introduces one of India’s pioneering awards for AI-generated and
            AI-assisted filmmaking. This section celebrates innovation,
            experimentation, and next-generation cinematic practices.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="origin-left my-16 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-400 to-transparent"
        />

        {/* Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="grid md:grid-cols-2 gap-14"
        >
          {/* Awards List */}
          <div className="bg-[#121214] border border-cyan-800 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">
              Awards Under This Category
            </h3>

            <ul className="space-y-3 text-yellow-200">
              {[
                "Best AI-Generated Film (Feature / Short)",
                "Best AI Storytelling Concept",
                "Best AI Visual / Animation Design",
                "Best Hybrid Film (AI + Live Action)",
                "Jury Special Mention – AI Innovation",
              ].map((award, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 hover:text-cyan-300 transition-all duration-300"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                  {award}
                </li>
              ))}
            </ul>
          </div>

          {/* What This Award Represents */}
          <div>
            <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
              What This Award Represents
            </h3>

            <p className="text-yellow-200 leading-relaxed mb-4">
              This award recognizes cutting-edge film technology and celebrates
              creators who merge art with algorithms to redefine cinematic
              language.
            </p>

            <p className="text-yellow-200 leading-relaxed mb-4">
              It provides a platform for AI-driven narrative experimentation and
              encourages bold storytelling beyond traditional filmmaking
              boundaries.
            </p>

            <p className="text-yellow-200 leading-relaxed">
              BIFF offers global visibility to digital, animation, and
              mixed-media filmmakers shaping the future of cinema.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AwardForAiCinema;
