import React from 'react'

function Odiacinema() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Odia Cinema Panorama (Competition)
      </h1>

      <p className="text-lg leading-relaxed mb-4">
        As a festival rooted in Odisha, BIFF proudly promotes Odia cinema as a vital cultural
        expression. This section celebrates contemporary Odia-language fiction films that reflect
        regional identity, folklore, social transformation, and artistic creativity.
      </p>

      <p className="text-lg leading-relaxed mb-4">
        It offers audiences deeper insight into Odisha’s cultural heritage while encouraging the
        growth of local filmmaking talent. Through international exposure and critical appreciation,
        BIFF aims to elevate Odia cinema’s global visibility and inspire filmmakers to continue
        exploring meaningful narratives that resonate both locally and internationally.
      </p>

      {/* ------------------------- DOWNLOAD SECTION ------------------------- */}
      <div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-yellow-400">
          Downloads & Submission Resources
        </h2>

        <p className="text-white/80 mb-6">
          Download the required documents for submitting films to the Odia Cinema Panorama.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Button 1 - Rules PDF */}
          <a
            href="/odiarules.pdf"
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

export default Odiacinema