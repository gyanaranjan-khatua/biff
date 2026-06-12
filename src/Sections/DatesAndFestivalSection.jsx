"use client";
import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Film, MapPin } from "lucide-react";

export default function DatesAndFestivalSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    }),
  };

  return (
    <section className="relative bg-[#0b0b0d] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Background glow gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/20 via-transparent to-yellow-800/10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-24">
        {/* DATES AND VENUE */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <CalendarDays className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-wide text-yellow-400">
            DATES AND VENUE
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Where heritage meets cinema — celebrating culture, creativity, and connection.
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.3}
          className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-10 text-neutral-300 leading-relaxed"
        >
          <p className="text-lg mb-6">
            The <span className="font-semibold text-yellow-300">1st Edition of BIFF</span> will be held from{" "}
            <span className="font-semibold text-yellow-300">1st to 5th February 2026</span> in{" "}
            <span className="font-semibold text-yellow-300">Bhubaneswar</span>, the cultural and temple city of Odisha.
          </p>
          <p className="mb-6">
            Known as the <span className="italic text-yellow-300">City of Heritage and Harmony</span>, Bhubaneswar
            provides a historically rich and aesthetically vibrant environment that resonates with cinema’s
            universality.
          </p>

          <h3 className="text-2xl font-semibold text-yellow-400 mb-4 flex items-center gap-2">
            <MapPin className="w-6 h-6 text-yellow-400" />
            Screening Venues
          </h3>
          <ul className="list-disc list-inside space-y-3 ml-3 text-neutral-300">
            <li>
              <span className="text-yellow-300">Odisha State Film & Cultural Centre</span> — Main Venue
            </li>
            <li>
              <span className="text-yellow-300">Ravenshaw Convention Auditorium</span> — Special Screenings
            </li>
            <li>
              <span className="text-yellow-300">Kalinga Studio Complex</span> — Industry & Masterclasses
            </li>
            <li>
              <span className="text-yellow-300">Outdoor & Public Screenings</span> — Heritage and cultural locations
            </li>
          </ul>
        </motion.div>

        {/* FESTIVAL SECTIONS AND CATEGORIES */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.5}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <Film className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-wide text-yellow-400">
            FESTIVAL SECTIONS AND CATEGORIES
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Celebrating cinematic diversity — from global storytelling to regional excellence.
          </p>
        </motion.div>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.6}
          className="grid md:grid-cols-2 gap-10"
        >
          {/* Competitive */}
          <div className="bg-[#111113] p-8 rounded-2xl border border-yellow-900/40 shadow-[0_0_25px_rgba(255,215,0,0.08)]">
            <h3 className="text-2xl font-semibold text-yellow-400 mb-4">
              A. COMPETITIVE SECTIONS
            </h3>
            <ul className="list-decimal list-inside space-y-3 text-neutral-300 ml-3">
              <li>
                <span className="text-yellow-300">International Competition</span> – Contemporary World Fiction Feature Films
              </li>
              <li>
                <span className="text-yellow-300">National Competition – Indian Language Cinema</span> – Contemporary Indian Fiction Feature Films in all recognized Indian languages
              </li>
              <li>
                <span className="text-yellow-300">Asian Select (NETPAC Award Competition)</span> – Contemporary Asian Fiction Feature Films
              </li>
              <li>
                <span className="text-yellow-300">Odia Panorama</span> – Contemporary Odia Language Feature Films
              </li>
              <li>
                <span className="text-yellow-300">National Short & Documentary Competition</span> – Indian Short Films and Documentaries with innovative storytelling
              </li>
            </ul>
          </div>

          {/* Non-Competitive */}
          <div className="bg-[#111113] p-8 rounded-2xl border border-yellow-900/40 shadow-[0_0_25px_rgba(255,215,0,0.08)]">
            <h3 className="text-2xl font-semibold text-yellow-400 mb-4">
              B. NON-COMPETITIVE SECTIONS
            </h3>
            <ul className="list-disc list-inside space-y-3 text-neutral-300 ml-3">
              <li>Cinema of the World – Acclaimed global films</li>
              <li>Special Screenings – Artistic or socially significant works</li>
              <li>Unheard India – Rare and indigenous language films</li>
              <li>Environmental Focus – Ecology, sustainability, coexistence</li>
              <li>Films on Sports and Spirit – Endurance, resilience, triumph</li>
              <li>Focus / Theme Section – Annual curated theme programme</li>
              <li>Centenary Tributes – Celebrating milestones in cinema</li>
              <li>Homage & Special Tributes – Honouring cinema’s great masters</li>
              <li>Retrospectives – Studies of iconic filmmakers</li>
              <li>Masterclasses, Seminars & Workshops – Learning with experts</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
