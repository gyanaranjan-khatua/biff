import React from "react";

function LogoDescription() {
  return (
    <section className="w-full bg-gradient-to-b from-[#faf8f3] via-white to-[#f4f1ea] py-5 px-6 md:px-10 text-[#1f2937]">
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <div className="text-center mb-5">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-[#0f172a]">
            Logo Description
          </h1>
          <p className="mt-3 text-lg italic text-[#a16207]">
            Bhubaneswar International Film Festival (BIFF)
          </p>
          <div className="mt-4 inline-block px-6 py-2 border border-[#d4af37] rounded-full text-sm font-medium text-[#7c5c12] bg-[#fff8e1]">
            “Where Heritage Meets Cinema”
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center mb-6">
          <span className="w-24 h-px bg-[#d4af37]" />
          <span className="mx-3 text-[#d4af37]">✦</span>
          <span className="w-24 h-px bg-[#d4af37]" />
        </div>

        {/* Content */}
        <div className="space-y-8 text-lg leading-relaxed text-[#374151]">

          <p>
            <span className="font-semibold text-[#0f172a]">
              Bhubaneswar, the City of Temples,
            </span>{" "}
            stands as a living museum of India’s spiritual and artistic heritage —
            a land where stone, rhythm, and silence have always spoken the language
            of divinity.
          </p>

          <p>
            It is the sacred place where{" "}
            <span className="font-medium text-[#7c5c12]">
              Lord Buddha’s peace
            </span>{" "}
            found its eternal echo, where the Jain Digambara monks pursued their
            path of ascetic <em>sādhanā</em>, and where the Saiva and Shakta
            traditions blossomed through meditation, devotion, and tantra.
          </p>

          <p>
            This ancient soil witnessed the{" "}
            <span className="font-medium text-[#7c5c12]">
              Kalinga War
            </span>
            , where rivers once ran red with blood — yet from that devastation
            arose the dawn of compassion, transformation, and peace.
          </p>

          <p>
            Here, the world’s most intricate stone sculptures were carved by
            hands that turned matter into prayer. It is where the great classical
            dance of{" "}
            <span className="font-medium text-[#7c5c12]">Odissi</span> was born,
            nurtured, and carried to global stages, and where every temple became
            a celestial reflection of heaven — crafted as homes for gods,
            goddesses, and human imagination alike.
          </p>

          <p>
            In this sacred confluence of art and spirit, the heritage of{" "}
            <span className="font-medium text-[#0f172a]">
              Odia cinema
            </span>{" "}
            found its voice — rooted in devotion, shaped by tradition, and
            expanding toward the global horizon.
          </p>

          <p>
            The logo of the{" "}
            <span className="font-semibold text-[#0f172a]">
              Bhubaneswar International Film Festival (BIFF)
            </span>{" "}
            embodies this essence — a meeting point of heritage and innovation,
            where the timeless artistry of Odisha transforms into the luminous
            language of world cinema.
          </p>
        </div>

        {/* Highlight Quote */}
        <div className="mt-14 bg-[#0f172a] text-[#f8f6ee] p-8 rounded-2xl shadow-xl border border-[#d4af3750]">
          <p className="text-xl md:text-2xl font-light italic leading-relaxed text-center">
            “A culture that has always turned{" "}
            <span className="text-[#d4af37] font-medium">
              war into wisdom,
            </span>{" "}
            stone into story, and light into life —
            <br className="hidden md:block" />
            proclaiming that Bhubaneswar is not only a city of temples,
            <br />
            but also a{" "}
            <span className="text-[#d4af37] font-medium">
              temple of imagination,
            </span>{" "}
            where heritage truly meets cinema.”
          </p>
        </div>

      </div>
    </section>
  );
}

export default LogoDescription;
