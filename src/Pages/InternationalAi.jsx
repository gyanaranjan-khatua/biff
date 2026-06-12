import React from "react";

function InternationalAi() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        International AI Film Festival (Competition)
      </h1>

      <p className="text-lg leading-relaxed mb-4">
        BIFF recognizes the transformative role of artificial intelligence in
        shaping the future of cinema. This pioneering section introduces
        audiences to films created with AI-assisted technologies, showcasing
        innovative storytelling, synthetic performance, virtual production, and
        computational creativity.
      </p>

      <p className="text-lg leading-relaxed mb-4">
        The programme encourages critical understanding of how technology
        intersects with human imagination while maintaining ethical artistic
        responsibility. By presenting AI-driven cinema, BIFF aims to inspire
        filmmakers, technologists, and audiences to engage with emerging
        cinematic possibilities that redefine creativity in the digital era.
      </p>

      {/* ------------------------- DOWNLOAD SECTION ------------------------- */}
      <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Downloads & Submission Resources
        </h2>

        <p className="text-white/80 mb-6">
          Download the official documents required for submitting AI-created films.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Button 1 - Rules */}
          <a
            href="/airules.pdf"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📄 Download Rules & Regulations
          </a>

          {/* Button 2 - Submission Form */}
          <a
            href="/aiform.docx"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📝 Download Submission Form
          </a>
        </div>
      </div>
      {/* ------------------------------------------------------------------- */}
    </div>
  );
}

export default InternationalAi;