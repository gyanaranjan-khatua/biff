"use client";
import React from "react";
import { motion } from "framer-motion";
import { FileText, Shield, Video, Cpu, Truck, ListCheck, DollarSign, Mail } from "lucide-react";

export default function RegulationsSection() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: (delay = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    }),
  };

  return (
    <section className="relative bg-[#223336] text-yellow-400 py-24 px-6 overflow-hidden">
      {/* Subtle golden glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/20 via-transparent to-yellow-800/10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0.1}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <FileText className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-wide font-serif bg-gradient-to-r  from-yellow-400 via-amber-200 to-amber-400 bg-clip-text text-transparent">
            REGULATIONS, GUIDELINES & COMMUNICATION
          </h2>
          <p className="text-neutral-400 mt-3 text-lg max-w-3xl mx-auto">
            Official rules, procedures, and instructions for filmmakers participating in BIFF.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid  gap-10 text-neutral-300">
          {/* Column 1 */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.3}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            {/* Announcement of Selection */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-yellow-400" /> Announcement of Selection
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              The Official Selection List will be announced on or before 15 November 2025. Once selected, a film cannot be withdrawn for any reason.
            </p>

            {/* Censorship */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-yellow-400" /> Censorship and Exemption
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>All films screened at BIFF are exempt from censorship under regulations of the Ministry of Information & Broadcasting, Government of India.</li>
              <li>Certified films will be screened in their approved versions; uncertified films will be screened under exemption.</li>
            </ul>

            {/* Screenings */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Video className="w-5 h-5 text-yellow-400" /> Screenings
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>Each selected film will receive two to three official screenings, including press and delegate shows.</li>
              <li>Additional screenings may occur only with written consent from the producer.</li>
            </ul>

            {/* Technical Standards */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-yellow-400" /> Technical Standards
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>Primary projection format: DCP (2K).</li>
              <li>Acceptable alternate formats: MOV, MP4, QuickTime ProRes, Blu-ray, DVD, subject to technical approval.</li>
            </ul>

            {/* Delivery & Shipping */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Truck className="w-5 h-5 text-yellow-400" /> Delivery and Shipping
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>Final DCPs or digital copies must reach the BIFF Office by 25 October 2025.</li>
              <li>BIFF encourages digital delivery via QubeWire with valid KDMs.</li>
              <li>For shared festival copies, one-way shipping cost (inbound or outbound) will be borne by BIFF.</li>
            </ul>
          </motion.div>

          {/* Column 2 */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.5}
            className="bg-[#111113] border border-yellow-900/40 rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.08)] p-8 space-y-8"
          >
            {/* Non-Competitive Sections */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <ListCheck className="w-5 h-5 text-yellow-400" /> Non-Competitive Sections
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              Films already released in Odisha are not eligible. Preview materials marked “For Cultural Purpose Only – No Commercial Value” will not be returned.
            </p>

            {/* Code of Ethics */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-yellow-400" /> Code of Ethics
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>Committee members cannot submit or represent competing films.</li>
              <li>Any attempt to influence the selection process will result in immediate disqualification.</li>
              <li>Decisions by the Festival Directorate are final.</li>
            </ul>

            {/* Entry Fee */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-yellow-400" /> Entry Fee
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              There is no entry fee for participation in BIFF. Submission is entirely free of charge, reaffirming the festival’s commitment to inclusivity and accessibility.
            </p>

            {/* Miscellaneous Provisions */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <ListCheck className="w-5 h-5 text-yellow-400" /> Miscellaneous Provisions
            </h3>
            <ul className="list-disc list-inside ml-3 space-y-2">
              <li>Any matter not covered under these regulations shall be decided by the Festival Director, whose decision is final and binding.</li>
              <li>BIFF follows the principles of transparency, professionalism, and cultural respect in all its operations.</li>
            </ul>

            {/* Correspondence */}
            <h3 className="text-2xl font-semibold text-yellow-400 mb-3 flex items-center gap-2">
              <Mail className="w-5 h-5 text-yellow-400" /> Correspondence and Communication
            </h3>
            <p className="text-neutral-300 leading-relaxed">
              Festival Directorate<br/>
              Bhubaneswar International Film Festival (BIFF)<br/>
              Odisha State Film & Cultural Centre, Unit–V<br/>
              Bhubaneswar – 751001, Odisha, India
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
