import React from 'react'

function NationalCompetition() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        National Competition – Indian Languages
      </h1>

      <p className="text-lg leading-relaxed mb-4">
        This section reflects BIFF’s commitment to celebrating India’s extraordinary linguistic and
        cultural diversity through cinema. Featuring contemporary fiction films from various Indian
        language industries, the programme offers audiences an opportunity to experience authentic
        regional narratives and artistic expressions.
      </p>

      <p className="text-lg leading-relaxed mb-4">
        It highlights evolving social realities, traditions, and creative innovations within Indian
        cinema. By presenting diverse storytelling approaches, BIFF encourages national cultural
        dialogue while fostering appreciation for regional filmmaking excellence and strengthening the
        unity of Indian cinema through its linguistic richness.
      </p>

      {/* ------------------------- DOWNLOAD SECTION ------------------------- */}
      <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Downloads & Submission Resources
        </h2>

        <p className="text-white/80 mb-6">
          Download the required documents for submitting films to the National Competition (Indian Languages).
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Button 1 - Rules PDF */}
          <a
            href="/indianpanoramarules.pdf"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📄 Download Rules & Regulations
          </a>

          {/* Button 2 - Submission Form PDF */}
          {/* <a
            href="#"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📝 Download Submission Form
          </a> */}
        </div>
      </div>
      {/* ------------------------------------------------------------------- */}
    </div>
  )
}

export default NationalCompetition