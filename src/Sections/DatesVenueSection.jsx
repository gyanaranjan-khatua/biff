"use client";
import React from "react";
import { motion } from "framer-motion";

const sectionTitle = {
  hidden: { opacity: 0, y: -20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const itemVariant = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function DatesVenueSection() {
  return (
    <div className="w-full bg-[#131b1c] text-[#d4a74a] py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* MAIN TITLE */}
        <motion.h1
          variants={sectionTitle}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center"
        >
          Dates, Venues & Sections
        </motion.h1>

        {/* FESTIVAL DATES */}
        <motion.div
          variants={itemVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-3 border-l-4 border-[#d4a74a] pl-5"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            📅 Festival Dates
          </h2>
          <p className="text-lg">
            <strong>BIFF 2025</strong> will take place from:
            <br />
            <span className="italic">___ (Dates to be finalized) — Bhubaneswar, Odisha</span>
          </p>
          <p className="opacity-90">
            A week-long immersive experience of screenings, talks, performances,
            and networking.
          </p>
        </motion.div>

        {/* FESTIVAL VENUES */}
        <motion.div
          variants={itemVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            🏛️ Festival Venues
          </h2>

          <ul className="space-y-2 text-lg pl-5">
            <li>• Main Auditorium (Opening & Closing Ceremonies)</li>
            <li>• Film Screening Theatres (Multiple Screens)</li>
            <li>• Odissi Research Centre & Cultural Amphitheatre</li>
            <li>• Heritage Art Galleries & Workshop Spaces</li>
            <li>• Campus Venues (Special Youth Screenings)</li>
          </ul>

          <p className="mt-4 font-semibold">Each venue is equipped with:</p>
          <ul className="space-y-1 pl-5">
            <li>• 2K/4K projection</li>
            <li>• Dolby or equivalent sound</li>
            <li>• Delegate lounges & hospitality desks</li>
          </ul>
        </motion.div>

        {/* FESTIVAL SECTIONS */}
        <motion.div
          variants={itemVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold">🎞️ Festival Sections (2025 Edition)</h2>

          {/* Section 1 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">1. International Competition</h3>
            <ul className="pl-5 space-y-1">
              <li>• World Cinema (Feature Films)</li>
              <li>• International Short Films</li>
              <li>• International Documentary Films</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">2. Indian Panorama</h3>
            <ul className="pl-5 space-y-1">
              <li>• Contemporary Indian Films</li>
              <li>• Films from Regional Languages</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">3. Odia Cinema Section</h3>
            <ul className="pl-5 space-y-1">
              <li>• Odia Feature Films (Competitive)</li>
              <li>• Odia Short Films</li>
              <li>• Odia Film Classics (Restored & Retrospectives)</li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">4. AI Cinema Section</h3>
            <ul className="pl-5 space-y-1">
              <li>• AI-generated Films</li>
              <li>• Hybrid Cinema</li>
              <li>• Digital Experimental Storytelling</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">5. Special Focus Sections</h3>
            <ul className="pl-5 space-y-1">
              <li>• Women Directors</li>
              <li>• Peace & Humanity Films</li>
              <li>• Tribal & Indigenous Cinema</li>
              <li>• Children’s Films</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">6. Heritage & Culture Showcase</h3>
            <ul className="pl-5 space-y-1">
              <li>• Films on spirituality, temples, art, history</li>
              <li>• Dance-film capsule: Odissi on Screen</li>
            </ul>
          </div>

          {/* Section 7 */}
          <div>
            <h3 className="text-xl font-semibold mb-2">7. Workshops & Industry Panels</h3>
            <ul className="pl-5 space-y-1">
              <li>• Script Lab</li>
              <li>• Editing Techniques</li>
              <li>• Sound for Cinema</li>
              <li>• AI Filmmaking Lab</li>
              <li>• Film Appreciation Sessions</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default DatesVenueSection;
