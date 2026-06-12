"use client";
import React from "react";
import { motion } from "framer-motion";

function Partners() {
  return (
    <div className="w-full min-h-screen bg-[#f8f5f0] text-[#1a1a1a] py-20 px-6">

      {/* PAGE HEADING */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-wide text-[#d4a74a]"
      >
        🤝 PARTNERS & SPONSORS
      </motion.h1>

      {/* INTRO */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center text-lg text-[#4d4d4d] leading-relaxed mb-20"
      >
        The Bhubaneswar International Film Festival (BIFF) is made possible through
        the support of visionary institutions, cultural bodies, and corporate
        partners who believe in the transformative power of cinema.
        <br /><br />
        Their collaboration strengthens BIFF’s mission to connect heritage,
        innovation, and global creativity.
      </motion.p>

      <div className="space-y-24">

        {/* ================= GOVERNMENT PARTNERS ================= */}
        <Section title="1️⃣ Government Partners" tagline="Strengthening Culture Through Vision & Public Collaboration">
          <p className="mb-4">
            BIFF collaborates with key government bodies that promote cinema,
            culture, heritage, and tourism in Odisha and India.
          </p>

          <ul className="list-disc list-inside space-y-3">
            <li>
              <strong>Department of Culture, Government of Odisha</strong> – Supporting
              preservation of heritage and promotion of performing arts.
            </li>
            <li>
              <strong>Department of Tourism, Government of Odisha</strong> – Showcasing
              Odisha as a global cultural destination.
            </li>
            <li>
              <strong>Information & Public Relations (I&PR) Department</strong> – Facilitating
              media support, communication, and festival outreach.
            </li>
            <li>
              <strong>Odisha Film Development Corporation (OFDC)</strong> – Encouraging
              film production, industry growth, and cinematic initiatives.
            </li>
            <li>
              <strong>Bhubaneswar Municipal Corporation (BMC)</strong> – Ensuring
              infrastructural and civic support for venues and public events.
            </li>
            <li>
              <strong>Odisha Sangeet Natak Akademi</strong> – Cultural performances,
              Odissi showcases & classical heritage support.
            </li>
            <li>
              <strong>Utkal University of Culture / Film Schools / Art Institutions</strong> –
              Academic collaborations, workshops, training & research.
            </li>
          </ul>

          <p className="mt-6 font-semibold italic">
            Government partners elevate BIFF into a cultural landmark for Odisha and India.
          </p>
        </Section>

        {/* ================= CORPORATE & CSR ================= */}
        <Section title="2️⃣ Corporate & CSR Partners" tagline="Building the Future of Cinema Through Responsible Collaboration">
          <p className="mb-6">
            BIFF welcomes corporate houses, CSR units, and industry partners committed
            to supporting cultural development, film education, and creative innovation.
          </p>

          <h4 className="font-semibold mb-3">Corporate Partnership Benefits:</h4>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>Brand visibility across festival venues & screens</li>
            <li>Presence on banners, posters, catalogues & media</li>
            <li>Celebrity interactions & networking opportunities</li>
            <li>CSR alignment with arts, culture, education & heritage preservation</li>
            <li>Special mentions at Opening & Closing Ceremonies</li>
          </ul>

          <h4 className="font-semibold mb-3">CSR Thematic Fit for BIFF:</h4>
          <ul className="list-disc list-inside space-y-2">
            <li>Cultural Preservation</li>
            <li>Heritage Research & Restoration</li>
            <li>Film Education & Youth Skill Development</li>
            <li>Digital Literacy & AI Film Innovation</li>
            <li>Community Outreach through Cinema</li>
            <li>Women Empowerment through Arts</li>
          </ul>

          <p className="mt-6 font-semibold italic">
            Corporate & CSR partners play a vital role in BIFF’s sustainability and community impact.
          </p>
        </Section>

        {/* ================= HOSPITALITY ================= */}
        <Section title="3️⃣ Hospitality & Airline Partners" tagline="Creating a World-Class Guest Experience">
          <p className="mb-4">
            Hospitality partners help BIFF host filmmakers, jury members, international guests,
            and dignitaries with warmth and excellence.
          </p>

          <h4 className="font-semibold mb-3">Hospitality Collaborations Include:</h4>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>Premium Hotels & Resorts</li>
            <li>Boutique Heritage Properties</li>
            <li>Travel & Tour Operators</li>
            <li>Local Transport Agencies</li>
          </ul>

          <h4 className="font-semibold mb-3">Airline Partners:</h4>
          <ul className="list-disc list-inside space-y-2">
            <li>Provide exclusive fares for delegates & guests</li>
            <li>Support international jury travel</li>
            <li>Offer logistic assistance for VIP movement</li>
          </ul>

          <p className="mt-6 font-semibold italic">
            These partnerships ensure BIFF reflects Odisha’s tradition of hospitality.
          </p>
        </Section>

        {/* ================= MEDIA PARTNERS ================= */}
        <Section title="4️⃣ Media Partners" tagline="Amplifying BIFF’s Voice Across India & the World">
          <p className="mb-4">
            Media partners play a crucial role in bringing BIFF’s stories, films,
            and cultural spirit to global audiences.
          </p>

          <h4 className="font-semibold mb-3">Categories of Media Partners:</h4>
          <ul className="list-disc list-inside space-y-2 mb-6">
            <li>National & Regional News Channels</li>
            <li>Print Media & Newspapers</li>
            <li>Online News Platforms</li>
            <li>FM & Radio Channels</li>
            <li>OTT Platforms</li>
            <li>Digital Media & Film Platforms</li>
            <li>Social Media Influencers & Content Partners</li>
          </ul>

          <h4 className="font-semibold mb-3">Media Deliverables Include:</h4>
          <ul className="list-disc list-inside space-y-2">
            <li>Coverage of screenings & red carpet events</li>
            <li>Interviews with filmmakers & guests</li>
            <li>Daily festival bulletins</li>
            <li>Live updates across social platforms</li>
            <li>Documentaries & festival after-movies</li>
          </ul>

          <p className="mt-6 font-semibold italic">
            Media partners help BIFF shine brighter on the global cultural map.
          </p>
        </Section>

        {/* ================= SPONSORSHIP KIT ================= */}
        <Section title="5️⃣ Sponsorship Kit (PDF)" tagline="A Complete Guide for Partners & Sponsors">
          <ul className="list-disc list-inside space-y-2 mb-8">
            <li>Festival Overview</li>
            <li>Mission & Objectives</li>
            <li>Audience & Delegate Profile</li>
            <li>Sponsorship Categories (Title, Platinum, Gold, Silver, Associate)</li>
            <li>Branding Opportunities</li>
            <li>CSR Alignment & Social Impact Areas</li>
            <li>Venue Branding Map</li>
            <li>Deliverables & Benefits</li>
            <li>Team Contact Details</li>
          </ul>

          <button className="px-8 py-3 border border-[#d4a74a] text-[#d4a74a] rounded-xl hover:bg-[#d4a74a] hover:text-white transition font-medium">
            Download Sponsorship Kit (PDF)
          </button>
        </Section>

      </div>
    </div>
  );
}

/* ================= REUSABLE SECTION ================= */

const Section = ({ title, tagline, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="w-full max-w-6xl mx-auto bg-white border border-[#dcd6c7] rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)] relative"
  >
    <div className="absolute left-0 top-0 h-full w-2 bg-[#1a1a1a] rounded-l-xl"></div>

    <h2 className="text-3xl md:text-4xl font-semibold mb-2 text-[#d4a74a]">
      {title}
    </h2>
    <p className="text-[#6b6b6b] text-lg mb-6">{tagline}</p>

    <div className="text-[#333] leading-relaxed text-[17px]">
      {children}
    </div>
  </motion.div>
);

export default Partners;
