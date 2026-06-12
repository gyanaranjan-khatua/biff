import React from "react";
import cityImg from "../assets/lingaraj.jpeg"; // ✅ add your image

function Bhubaneswar() {
  const introText = `
GLIMPSES OF BIFF 2026

In Bhubaneswar, the Temple City, intricately carved stone tells timeless stories like celluloid frames. BIFF 2026 captures heritage, innovation, and global cinema where tradition and storytelling beautifully converge.
`;

  const content = `
Bhubaneswar, the capital of Odisha, is a city where ancient heritage and contemporary life coexist in harmony. Known as the Temple City of India, Bhubaneswar is home to centuries-old architectural marvels, sacred traditions, and a living cultural legacy.

With over 700 historic temples, including the iconic Lingaraj Temple, along with Buddhist and Jain sites such as Dhauli, Udayagiri, and Khandagiri, the city reflects a deep civilizational continuity.

At the same time, Bhubaneswar has emerged as a modern, planned, and fast-growing urban centre, offering world-class infrastructure, cultural venues, and connectivity.

Bhubaneswar is also gaining recognition as a cultural and creative hub, hosting festivals, art movements, literary gatherings, and cinematic events.

For the Bhubaneswar International Film Festival (BIFF), the city is more than a host—it is a philosophical backdrop, where timeless stories meet modern cinematic visions.

Bhubaneswar—where history breathes, culture lives, and creativity finds its home.
`;

  return (
    <section className="w-full bg-[#0b0b0d] text-gray-200 py-16 md:py-20 px-4 md:px-8 lg:px-16">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-4">
          About Bhubaneswar
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto rounded-full"></div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* LEFT (TEXT) */}
        <div className="space-y-6">
          {content.split("\n\n").map((para, index) => (
            <p key={index} className="text-gray-300 text-[16px] leading-7">
              {para}
            </p>
          ))}
        </div>

        {/* RIGHT (IMAGE + INTRO) */}
        <div className="space-y-6">

          {/* IMAGE CARD */}
          <div className="relative group rounded-2xl overflow-hidden shadow-2xl border border-yellow-700/30">
            <img
              src={cityImg}
              alt="Bhubaneswar"
              className="w-full h-[260px] sm:h-[320px] md:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

            {/* overlay text */}
            <div className="absolute bottom-4 left-4">
              <p className="text-amber-400 text-sm tracking-wide">
                Temple City of India
              </p>
              <h3 className="text-white text-lg font-semibold">
                Bhubaneswar, Odisha
              </h3>
            </div>
          </div>

          {/* INTRO TEXT */}
          <p className="whitespace-pre-line text-gray-300 text-[16px] leading-7 border-l-4 border-amber-400 pl-4 italic">
            {introText}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Bhubaneswar;