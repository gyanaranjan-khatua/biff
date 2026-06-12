import React from "react";

function Vision() {
  return (
    <section className="w-full bg-[#223336] text-[#faf7f2] py-20 px-6 md:px-16 lg:px-32">
      <div className="max-w-5xl mx-auto">
        {/* Decorative Heading */}
        <div className="relative mb-10">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-wide text-center">
            Our Vision
          </h2>

          {/* Decorative classical lines */}
          <div className="flex items-center justify-center mt-4 space-x-4">
            <span className="h-[2px] w-20 bg-[#faf7f2] opacity-40"></span>
            <span className="text-xl">✦</span>
            <span className="h-[2px] w-20 bg-[#faf7f2] opacity-40"></span>
          </div>
        </div>

        {/* Content */}
        <p className="text-lg leading-relaxed text-[#faf7f2]/90 tracking-wide">
          To establish Bhubaneswar—the Temple City of India—as a globally
          respected cinematic capital where heritage, creativity,
          spirituality, and technology converge. BIFF envisions cinema as a
          sacred medium of cultural dialogue, human expression, and artistic
          continuity, rooted deeply in Odisha’s civilizational legacy while
          engaging dynamically with Indian, world, and AI-driven cinema.
          <br /><br />
          The festival aspires to position Odisha as a meeting ground where
          tradition inspires innovation, regional identity gains global voice,
          and cinema evolves as a bridge between past wisdom and future
          imagination. “Where Heritage Meets Cinema” reflects not just our
          tagline, but the philosophical essence of BIFF.
        </p>
      </div>
    </section>
  );
}

export default Vision;
