import React from "react";
import aboutImg from "../assets/biff.png";

function AboutUs() {
  const content = `
The Bhubaneswar International Film Festival (BIFF) is envisioned as a world-class cultural landmark that celebrates the art of cinema in its purest and most inspiring form. Hosted in the historic and culturally vibrant city of Bhubaneswar, BIFF serves as a global platform where filmmakers, artists, scholars, students, and cinephiles converge to honour the universal language of storytelling.

BIFF is committed to bridging Odisha with the international film community by bringing global cinema to our state and presenting Odia cinema to the world. It provides a prestigious stage for acclaimed filmmakers, emerging talents, and independent storytellers to showcase their creative excellence.

Since its inception, BIFF has been envisioned as a global cinematic platform deeply rooted in India’s cultural and artistic traditions. It creates a unified space where filmmakers and thinkers engage with powerful cinema that reflects humanity, heritage, innovation, and contemporary thought.

BIFF’s film curation focuses on culturally rich, aesthetically refined, and socially relevant works, carefully selected by experienced programmers and jury members.

Hosted in Bhubaneswar — the City of Temples and Cultural Capital of Odisha — the festival draws inspiration from a land shaped by ancient wisdom and artistic brilliance.

At BIFF, cinema becomes a dialogue—between cultures, generations, and ideas. The festival features screenings, discussions, masterclasses, and immersive experiences.

BIFF also embraces the future of cinema by encouraging experimental forms, independent narratives, and emerging technologies including AI-driven filmmaking.

More than a festival, BIFF is a cultural movement—a collective endeavour to nurture creativity, strengthen international bonds, and celebrate cinema as an art that unites humanity.
`;

  return (
    <section className="w-full bg-[#f9fafb] py-16 md:py-20 px-4 md:px-8 lg:px-16">
      
      {/* HEADER */}
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-gray-900 mb-4">
          About BIFF 2026
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto rounded-full"></div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* LEFT */}
        <div className="space-y-6">
          <p className="text-gray-700 text-[16px] leading-7 whitespace-pre-line">
            {content.split("\n\n")[0]}
          </p>

          {/* IMAGE */}
          <div className="relative group rounded-2xl overflow-hidden shadow-xl">
            <img
              src={aboutImg}
              alt="BIFF"
              className="w-full h-[260px] sm:h-[320px] md:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-sm text-amber-300">Bhubaneswar</p>
              <h3 className="text-lg font-semibold">
                Cultural Capital of Odisha
              </h3>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-5">
          {content.split("\n\n").slice(1).map((para, index) => (
            <p
              key={index}
              className="text-gray-700 text-[16px] leading-7"
            >
              {para}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutUs;