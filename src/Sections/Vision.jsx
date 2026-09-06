import React from "react";

function Vision() {
  return (
    <section className="relative overflow-hidden bg-[#223336] py-20 px-6 md:px-16 lg:px-32">

      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-white">
            Our Vision
          </h2>

          <div className="flex justify-center mt-5">
            <div className="w-24 h-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400"></div>
          </div>

          <p className="mt-4 text-amber-100 tracking-[0.25em] uppercase text-xs">
            Where Heritage Meets Cinema
          </p>
        </div>

        {/* Vision Card */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_60px_rgba(0,0,0,0.45)]">

          {/* Decorative Glow */}
          <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl"></div>
          <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-emerald-400/10 blur-3xl"></div>

          <div className="relative border-l-4 border-amber-400 px-8 md:px-10 py-10">

            <div className="space-y-6 text-[17px] leading-8 text-gray-200 text-justify">

              <p>
                To establish Bhubaneswar—the Temple City of India—as a globally
                respected cinematic capital where heritage, creativity,
                spirituality, and technology converge. BIFF envisions cinema as
                a sacred medium of cultural dialogue, human expression, and
                artistic continuity, rooted deeply in Odisha's civilizational
                legacy while engaging dynamically with Indian, world, and
                AI-driven cinema. The festival aspires to position Odisha as a meeting ground
                where tradition inspires innovation, regional identity gains
                global voice, and cinema evolves as a bridge between past wisdom
                and future imagination.           "Where Heritage Meets Cinema" reflects not just our tagline, but
                the philosophical essence of BIFF.
              </p>

            

             

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Vision;