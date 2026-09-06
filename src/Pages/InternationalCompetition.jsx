import React from 'react'

function InternationalCompetition() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        International Competition – New Language of Cinema Today
      </h1>

      <p className="text-lg leading-relaxed mb-4">
        At BIFF, this section is curated to introduce audiences and film enthusiasts to the evolving
        language of global cinema. We present contemporary international fiction feature films that
        redefine storytelling through innovative visual style, narrative experimentation, and cultural
        diversity.
      </p>

      <p className="text-lg leading-relaxed mb-4">
        The programme invites viewers to explore how filmmakers across the world interpret modern
        human experiences, social changes, and artistic expression. By showcasing fresh cinematic
        voices, BIFF aims to expand audience perspectives, nurture global cultural understanding, and
        inspire appreciation for new cinematic forms shaping the future of world cinema.
      </p>

      {/* ------------------------- NEW SECTION ------------------------- */}
      <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Downloads & Submission Resources
        </h2>

        <p className="text-white/80 mb-6">
          Please download the official documents required for film submission to the 
          International Competition category.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Button 1 */}
          <a
            href="/internationalrules.pdf"
            download
            target="_blank"
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📄 Download Rules & Regulations
          </a>

          {/* Button 2 */}
          {/* <a
            href="#"
            target="_blank"
            className="px-6 py-3 rounded-lg bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition text-center"
          >
            📝 Download Submission Form
          </a> */}
        </div>
      </div>
      {/* -------------------------------------------------------------- */}
    </div>
  )
}

export default InternationalCompetition