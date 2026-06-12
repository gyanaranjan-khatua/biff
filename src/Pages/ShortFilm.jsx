import React from 'react'

function ShortFilm() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Short Film & Documentary Competition
      </h1>

      <p className="text-lg leading-relaxed mb-4">
        BIFF strongly supports emerging filmmakers and independent storytelling through this vibrant
        section dedicated to short fiction films and documentaries. These concise yet powerful works
        often capture profound human experiences, social issues, cultural narratives, and experimental
        creativity.
      </p>

      <p className="text-lg leading-relaxed mb-4">
        The programme provides audiences with fresh perspectives, innovative cinematic techniques, and
        meaningful stories from diverse communities. By encouraging new talent and independent voices,
        BIFF aims to foster cinematic innovation while cultivating appreciation for short-format
        storytelling as an essential artistic form.
      </p>

      {/* ------------------------- DOWNLOAD SECTION ------------------------- */}
      <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Downloads & Submission Resources
        </h2>

        <p className="text-white/80 mb-6">
          Download the required documents for short film & documentary submission.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Button 1 - Rules PDF */}
          <a
            href="/shortfilmrules.pdf"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📄 Download Rules & Regulations
          </a>

          {/* Button 2 - Submission Form PDF */}
          <a
            href="/shortfilmform.docx"
            download
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📝 Download Submission Form
          </a>
        </div>
      </div>
      {/* ------------------------------------------------------------------- */}
    </div>
  )
}

export default ShortFilm