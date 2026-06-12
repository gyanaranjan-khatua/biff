"use client";
import React from "react";
import { motion } from "framer-motion";

function GuestJury() {
  return (
    <div className="w-full min-h-screen bg-[#131b1c] text-[#d4a74a] py-20 px-6">
      
      {/* PAGE TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-wide"
      >
        GUESTS & JURY
      </motion.h1>

      {/* SECTIONS WRAPPER */}
      <div className="space-y-24">

        {/* JURY MEMBERS */}
        <SectionBlock title="Jury Members" desc="Meet the esteemed jury who bring expertise, experience, and creative vision to the festival." />

        {/* SPECIAL GUESTS */}
        <SectionBlock title="Special Guests" desc="Celebrated personalities who honor the festival with their presence." />

        {/* SPEAKERS & TRAINERS */}
        <SectionBlock title="Speakers & Trainers" desc="Industry experts conducting workshops, masterclasses, and knowledge sessions." />

      </div>
    </div>
  );
}

// COMPONENT FOR EACH SECTION
const SectionBlock = ({ title, desc }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-4">{title}</h2>
      <p className="text-[#c9b27a] text-lg mb-10">{desc}</p>

      {/* GRID PLACEHOLDER CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04 }}
            className="bg-[#1b2425] rounded-2xl overflow-hidden shadow-xl border border-[#d4a74a]/20"
          >
            <div className="h-44 bg-[#2b3435]"></div>

            <div className="p-5">
              <h3 className="text-xl font-semibold">Name Placeholder</h3>
              <p className="text-sm mt-1 text-[#c0ad78]">Designation / Role</p>
            </div>
          </motion.div>
        ))}

      </div>
    </motion.div>
  );
};

export default GuestJury;
