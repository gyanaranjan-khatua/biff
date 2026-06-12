import React from "react";

function Mission() {
  const missionText = `
BIFF is committed to celebrating excellence in Indian, Odia, and world cinema by creating an inclusive global platform for artistic exchange, cultural dialogue, and cinematic innovation. The festival strives to preserve Odisha’s cultural heritage—its temples, dance, sculpture, literature, and philosophy—by integrating these elements into contemporary cinematic discourse. 

BIFF empowers filmmakers through education, masterclasses, workshops, global exposure, and collaborative networks while encouraging independent voices and experimental storytelling. 

Recognizing the evolving language of cinema, BIFF actively promotes emerging technologies including AI filmmaking, digital arts, and hybrid narrative forms, positioning Bhubaneswar as a national hub for future cinema. Through curated screenings, awards, research initiatives, and cultural diplomacy, BIFF aims to elevate Odia cinema globally, strengthen Indian cinematic identity internationally, and foster ethical, meaningful, and forward-looking cinematic practices worldwide.
`;

  return (
    <div className="w-full min-h-screen bg-[#faf7f2] px-6 md:px-16 py-16 flex items-center justify-center">
      <div className="max-w-4xl text-center">

        {/* Ornamental Header */}
       

        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-[#223336] tracking-wide">
          Our Mission
        </h1>
         <div className="flex justify-center mb-5">
          <div className="w-20 h-1 bg-[#c3b08f] rounded-full"></div>
        </div>

        {/* Decorative symbol (replaceable with your logo if needed) */}
       

        {/* Content Box */}
        <div className="bg-white/80 backdrop-blur-md border border-[#d7d1c6] shadow-lg rounded-xl px-8 py-10 text-[#223336] text-lg leading-8 whitespace-pre-line font-light">
          {missionText}
        </div>

        {/* Bottom Decorative Line */}
        <div className="flex justify-center mt-8">
          <div className="w-28 h-[2px] bg-[#c3b08f] rounded-full"></div>
        </div>

      </div>
    </div>
  );
}

export default Mission;
