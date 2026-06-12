"use client";
import React from "react";
import { motion } from "framer-motion";

const titleVariant = {
  hidden: { opacity: 0, y: -20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Jury() {
  return (
    <div className="w-full bg-[#131b1c] text-[#d4a74a] py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* MAIN TITLE */}
        <motion.h1
          variants={titleVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center"
        >
          Jury & Guests – BIFF 2025
        </motion.h1>

        {/* INTERNATIONAL JURY */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4 border-l-4 border-[#d4a74a] pl-5"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            3️⃣ International Jury (Feature Films)
          </h2>

          <p>Comprising globally respected:</p>
          <ul className="pl-5 space-y-1">
            <li>• Film directors</li>
            <li>• Cinematographers</li>
            <li>• Festival curators</li>
            <li>• Writers & critics</li>
          </ul>

          <p className="opacity-90">
            They bring global perspectives to evaluate storytelling, technique, cultural
            value, and artistic excellence.
          </p>
        </motion.div>

        {/* NATIONAL JURY */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            🎥 National Jury (Indian & Odia Cinema)
          </h2>

          <p>A distinguished panel of:</p>
          <ul className="pl-5 space-y-1">
            <li>• National award–winning filmmakers</li>
            <li>• Renowned actors</li>
            <li>• Producers</li>
            <li>• Film educators</li>
            <li>• Critics and scholars</li>
          </ul>

          <p className="opacity-90">
            Their role is to honour excellence within Indian and Odia cinematic traditions.
          </p>
        </motion.div>

        {/* AI CINEMA JURY */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            🤖 AI Cinema Jury (Special Category)
          </h2>

          <p>Experts in:</p>
          <ul className="pl-5 space-y-1">
            <li>• AI storytelling</li>
            <li>• Digital arts</li>
            <li>• VFX</li>
            <li>• Experimental cinema</li>
            <li>• New media technologies</li>
          </ul>

          <p className="opacity-90">
            This jury explores emerging creativity driven by technology.
          </p>
        </motion.div>

        {/* FESTIVAL GUESTS */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            👥 Festival Guests
          </h2>

          <p>BIFF 2025 will host a rich line-up of personalities, including:</p>

          <ul className="pl-5 space-y-1">
            <li>• Celebrated Indian & international filmmakers</li>
            <li>• Actors, cinematographers, editors, sound designers</li>
            <li>• Cultural icons, dancers, and musicians</li>
            <li>• Diplomats, academicians & international cultural delegates</li>
            <li>• Representatives from global film festivals</li>
            <li>• OTT platform executives & industry professionals</li>
          </ul>

          <p className="font-semibold mt-4">Guest events include:</p>
          <ul className="pl-5 space-y-1">
            <li>• Red carpet appearances</li>
            <li>• Panel discussions</li>
            <li>• Masterclasses</li>
            <li>• Meet-the-filmmaker sessions</li>
            <li>• Cultural evenings</li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
}

export default Jury;
