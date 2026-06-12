import React from "react";

function Program() {
  const programs = [
    "Grand Opening and Closing Ceremonies accompanied by curated cultural performances and red-carpet engagements",
    "International, Indian, Odia, and AI Cinema sections, including special curated packages, country focus segments, tributes, and retrospectives",
    "Dedicated Odia Cinema section highlighting regional excellence and heritage",
    "Workshops, masterclasses, panel discussions, and academic sessions led by filmmakers, scholars, and industry experts",
    "Interactive sessions, filmmaker conversations, and audience engagements",
    "Special showcases focusing on innovation, AI cinema, experimental films, and digital storytelling",
  ];

  return (
    <section className="w-full bg-[#faf7f2] text-[#223336] py-20 px-6 md:px-16 lg:px-32">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-wide">
            Festival Programmes – In Brief
          </h2>

          {/* decorative premium line */}
          <div className="flex items-center justify-center mt-5 space-x-4">
            <span className="h-[2px] w-24 bg-[#223336] opacity-30"></span>
            <span className="text-2xl text-[#223336]">✦</span>
            <span className="h-[2px] w-24 bg-[#223336] opacity-30"></span>
          </div>

          <p className="mt-6 text-lg opacity-80">
            BIFF presents a carefully curated range of programmes that celebrate cinema
            as art, culture, and dialogue.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((item, index) => (
            <div
              key={index}
              className="
                bg-[#223336] text-[#faf7f2] 
                p-6 rounded-2xl shadow-lg border border-[#ffffff22]
                hover:-translate-y-2 hover:shadow-2xl 
                transition-all duration-300
              "
            >
              <div className="text-3xl font-bold text-[#d4b98a] mb-3">
                {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </div>
              <p className="opacity-90 leading-relaxed">{item}</p>
            </div>
          ))}
        </div>

        {/* Footer text */}
        <p className="mt-14 text-center text-lg text-[#223336] opacity-80">
          BIFF aims to function as an evolving cultural and cinematic ecosystem, not just a festival event.
        </p>
      </div>
    </section>
  );
}

export default Program;
