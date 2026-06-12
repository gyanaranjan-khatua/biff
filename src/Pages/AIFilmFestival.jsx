"use client";
import React from "react";
import { motion } from "framer-motion";

import aiHero from "../assets/ai-hero.webp";
import ai1 from "../assets/ai1.jpg";
import ai2 from "../assets/ai2.jpg";
import ai3 from "../assets/ai3.jpg";
import ai4 from "../assets/ai4.jpg";

export default function AIFilmFestival() {
  const gallery = [ai1, ai2, ai3, ai4];

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white via-[#faf7f2] to-[#f1efe8] text-[#111827] py-12 px-6 md:px-20">

      {/* HERO */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-14">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#0f1722]">
           BIFF AI INTERNATIONAL  FILM FESTIVAL
          </h1>

          <p className="text-lg md:text-xl text-[#374151] font-medium">
            <span className="italic block mb-2">“Where Imagination Meets Intelligence”</span>
            BIFF proudly presents one of India’s first dedicated festival sections exploring
            AI-driven filmmaking — a bold new era where creativity merges with computational
            innovation. AI Cinema is not just a category; it is the future of storytelling,
            redefined.
          </p>

          {/* <div className="flex gap-4 items-center">
            <button className="px-5 py-3 bg-[#0f1722] text-white rounded-xl font-medium shadow-md hover:opacity-95 transition">
              Explore Programs
            </button>
            <button className="px-5 py-3 border border-[#d1b054] text-[#0f1722] rounded-xl font-medium hover:bg-[#fff7df] transition">
              Submit Your Film
            </button>
          </div> */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden shadow-xl"
        >
          <img src={aiHero} alt="AI Cinema hero" className="w-full h-80 object-cover" />
        </motion.div>
      </section>

      {/* CONTENT */}
      <main className="max-w-5xl mx-auto space-y-12">

        {/* WHAT IS AI CINEMA */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/90 p-8 rounded-2xl border border-[#e9e6df] shadow"
        >
          <h2 className="text-2xl font-semibold mb-4">What is AI Cinema?</h2>

          <p className="text-[#475569] leading-relaxed mb-6">
            AI Cinema refers to films created fully or partially using Artificial Intelligence
            tools, generative models, computational systems, and algorithmic workflows. It represents
            a new frontier of cinematic expression where human imagination collaborates with
            intelligent machines to build narratives, visuals, soundscapes, and experiences.
          </p>

          <h3 className="font-semibold mb-2">Forms of AI Cinema Include:</h3>
          <ul className="list-disc ml-6 text-[#475569] space-y-1 mb-6">
            <li>AI-generated animation</li>
            <li>Image-to-video storytelling</li>
            <li>Generative scriptwriting</li>
            <li>AI-based visual design</li>
            <li>Hybrid films blending live-action & AI</li>
            <li>Neural rendering & simulation</li>
            <li>Voice synthesis & AI soundscapes</li>
          </ul>

          <h3 className="font-semibold mb-2">What Makes AI Cinema Special</h3>
          <p className="text-[#475569] leading-relaxed">
            AI Cinema breaks traditional production limitations, empowers independent creators,
            enables limitless visual worlds, and introduces entirely new cinematic languages.
            By democratizing advanced creative tools, AI allows storytellers beyond conventional
            studio systems to realize expansive ideas with unprecedented freedom.
          </p>
        </motion.article>

        {/* BIFF VISION */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="bg-[#0b1220] text-[#f8f6ee] p-8 rounded-2xl border border-[#2b3745] shadow-lg"
        >
          <h2 className="text-2xl font-semibold text-[#ffd873] mb-4">
            BIFF’s Vision for AI Cinema
          </h2>
          <p className="text-[#e6e1d1] leading-relaxed">
            Through its AI Cinema initiative, BIFF positions Bhubaneswar as a national hub for
            AI-driven filmmaking — a space where technology and culture coexist to inspire
            experimentation, ethical innovation, and the next generation of global creators.
          </p>
        </motion.article>

        {/* AI CINEMA AWARD */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/90 p-8 rounded-2xl border border-[#e9e6df] shadow"
        >
          <h2 className="text-2xl font-semibold mb-4">
            The Award for AI Cinema
          </h2>

          <p className="text-[#475569] leading-relaxed mb-6">
            The BIFF Award for AI Cinema honours films that boldly embrace innovation,
            experimentation, and technological artistry, celebrating creators who explore
            new frontiers of storytelling through artificial intelligence.
          </p>

          <h3 className="font-semibold mb-2">Award Categories:</h3>
          <ul className="list-disc ml-6 text-[#475569] space-y-1 mb-6">
            <li>Best AI-Generated Film (Feature / Short)</li>
            <li>Best AI Concept & Storytelling</li>
            <li>Best AI Visual Design / Animation</li>
            <li>Best Hybrid AI + Live Action Film</li>
            <li>Special Jury Mention – AI Innovation</li>
          </ul>

          <h3 className="font-semibold mb-2">Selection Criteria</h3>
          <p className="text-[#475569] leading-relaxed">
            Films are evaluated on creativity and originality, technical innovation, ethical
            and transparent use of AI tools, strong aesthetic impact, coherent narrative
            structure, and meaningful synergy between human vision and artificial intelligence.
            Through this award, BIFF signals India’s confident stride into the future of global cinema.
          </p>
        </motion.article>

        {/* AI FILM CHALLENGE */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-[#0b1220] text-[#f8f6ee] p-8 rounded-2xl border border-[#2b3745] shadow-lg"
        >
          <h2 className="text-2xl font-semibold text-[#ffd873] mb-4">
            AI Film Challenge
          </h2>

          <p className="text-[#e6e1d1] leading-relaxed">
            The BIFF AI Film Challenge is an open creative arena inviting filmmakers, students,
            animators, coders, designers, and AI enthusiasts to create a 1–3 minute AI-driven
            film based on a theme announced 30 days prior to the festival. Mandatory use of AI
            tools such as Sora, MidJourney, Runway, Pika, Luma, or AudioCraft is required.
            Open to individuals and teams, winners receive the AI Cinema Trophy, festival
            screenings, website & YouTube features, expert masterclasses, and Certificates of Merit.
          </p>
        </motion.article>

        {/* ARTICLES & INNOVATIONS */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/90 p-8 rounded-2xl border border-[#e9e6df] shadow"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Articles & Innovations
          </h2>
          <p className="text-[#475569] leading-relaxed">
            A knowledge hub exploring AI cinema’s evolution — featuring curated articles on
            generative animation, prompt engineering, AI ethics, neural cinematography,
            post-production automation, and emerging creative workflows. Innovation showcases
            include tool demos, behind-the-scenes breakdowns, interviews, and case studies of
            award-winning AI films.
          </p>
        </motion.article>

        {/* GALLERY */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="bg-white/95 p-6 rounded-2xl border border-[#e9e6df] shadow"
        >
          <h2 className="text-2xl font-semibold mb-6">Gallery — A Visual Archive of AI Brilliance</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((src, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl bg-[#0f1722] hover:scale-105 transition"
              >
                <img src={src} alt={`AI gallery ${i + 1}`} className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>

          <p className="mt-6 text-[#475569] leading-relaxed">
            A curated archive of AI-generated stills, concept art, visual experiments,
            prompt-driven storyboards, behind-the-scenes workflows, and a dedicated winners’
            gallery from the AI Film Challenge — documenting innovation and inspiring future creators.
          </p>
        </motion.section>

      </main>
    </div>
  );
}
