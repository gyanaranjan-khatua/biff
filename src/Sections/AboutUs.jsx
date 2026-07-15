import React from "react";

function AboutUs() {
 const content = `
Bhubaneswar International Film Festival (BIFF) is held annually in the vibrant city of Bhubaneswar – the City of Temples, Odisha, envisioned as a world-class cultural landmark celebrating the art of cinema in its most inspiring form. BIFF is a globally curated platform for filmmakers, artists, scholars, students, and cinephiles, celebrating cultural diversity, indigenous heritage, historical narratives, social transformation, and the evolution of cinema from its earliest roots to contemporary innovations.

BIFF is committed to connecting Odisha with the global cinematic landscape by bringing the finest of world cinema to the state while showcasing the richness of Odia cinema—deeply rooted in India's cultural and artistic traditions—to the international stage.

The festival features curated screenings, masterclasses, panel discussions, retrospectives, and interactive sessions that promote film literacy, film appreciation, and critical analysis, inspiring the next generation of filmmakers and cinema enthusiasts.

BIFF also highlights special curated selections of films that celebrate cultural diversity and heritage beyond competition. These include works by women filmmakers, folk and tribal language cinema, indigenous stories, children's films, and films that advocate for a sustainable future.

A special tribute, "Classic Icons of Odia Cinema," honours and celebrates legendary filmmakers and artists whose vision and craftsmanship laid the foundation for Odia cinema.

BIFF — Preserving Heritage. Celebrating Cinema.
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

          {/* YouTube Video */}
         <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-video border border-gray-200">
  <iframe
    className="absolute inset-0 w-full h-full"
    src="https://www.youtube.com/embed/Nl3V_8QSwlo"
    title="BIFF Official Video"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  />
</div>

      
        </div>

        {/* RIGHT */}
        <div className="space-y-5">
          {content
            .split("\n\n")
            .slice(1)
            .map((para, index) => (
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