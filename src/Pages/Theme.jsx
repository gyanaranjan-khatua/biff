import React from "react";

function Theme() {
  return (
    <div className="w-full min-h-screen bg-[#f7f7f3] text-[#1a1a1a] py-16 px-6">
      
      {/* CONTAINER */}
      <div className="max-w-5xl mx-auto bg-white shadow-xl border border-[#d3c5a5] rounded-xl p-10">

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-center text-[#b38728] mb-8">
          Theme & Highlights – BIFF 2025
        </h1>

        {/* THEME SECTION */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-[#b38728] mb-4">
            Theme of BIFF 2025: “Heritage • Humanity • Horizon”
          </h2>

          <p className="text-lg leading-relaxed text-[#2c2c2c]">
            BIFF 2025 celebrates cinema as a bridge between ancient wisdom and future vision.
            Inspired by Bhubaneswar’s legendary identity as the Cultural and Temple Capital of India,
            this year’s festival theme reflects how storytelling transcends borders, generations, and
            artistic mediums. The essence of "Heritage • Humanity • Horizon" symbolizes Odisha’s deep
            cultural soul, the compassionate spirit shaped by the transformation after the Kalinga War,
            and the limitless future of cinema shaped by AI, digital innovation, and global creative
            collaborations.
          </p>

          <p className="text-lg leading-relaxed mt-4 text-[#2c2c2c]">
            The theme brings together the timeless heritage of Kalinga, the emotional and cultural
            journey of humanity, and the exciting horizon of new-age filmmaking. It invites filmmakers,
            artists, and audiences to explore how cinema continues to evolve, yet remains rooted in the
            stories that define us.
          </p>
        </div>

        {/* HIGHLIGHTS SECTION */}
        <div className="bg-[#131b1c] text-[#e9d7a6] p-8 rounded-xl shadow-inner">

          <h2 className="text-2xl font-semibold text-center mb-6">
            BIFF 2025 Highlights
          </h2>

          <p className="text-base leading-relaxed mb-4">
            BIFF 2025 presents an international-scale cinematic experience, bringing together films,
            artists, scholars, and cultural icons from across the globe. The festival features a
            prestigious International Competition showcasing handpicked feature films, shorts,
            documentaries, and experimental works. This year includes a special Odia Cinema
            Excellence segment dedicated to honoring storytellers and visionaries contributing to the
            evolution of Odia filmmaking.
          </p>

          <p className="text-base leading-relaxed mb-4">
            For the first time in Odisha, the festival introduces the AI Cinema Award, recognizing
            pathbreaking achievements in Artificial Intelligence–generated films and innovative
            narrative technologies. Alongside cinematic celebrations, audiences can immerse
            themselves in heritage performances—from classical Odissi dance and temple-inspired
            installations to thematic music evenings and cultural art showcases.
          </p>

          <p className="text-base leading-relaxed mb-4">
            BIFF 2025 also offers masterclasses and workshops led by renowned filmmakers,
            cinematographers, editors, and global cinema experts. International exchange programs,
            developed in collaboration with film festivals, embassies, and cultural institutions,
            further strengthen BIFF’s global presence. Special attention is given to Women in Cinema,
            Children’s Cinema, Peace Films, and Tribal & Indigenous stories, creating a platform for
            powerful voices that shape society.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Theme;
