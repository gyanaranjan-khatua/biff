import React from "react";

function Awards() {
  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#223336] flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide mb-6">
          BIFF <span className="text-[#d4b98a]">Awards </span>
        </h1>

        {/* Divider */}
        <div className="w-24 h-1 bg-[#d4b98a] mx-auto mb-10 rounded-full"></div>

        {/* Message Box */}
        <div className="bg-white/80 backdrop-blur-md border border-[#00000010] shadow-xl rounded-2xl p-10">
          <p className="text-lg leading-relaxed opacity-85">
            The winners of the <strong>Bhubaneswar International Film Festival (BIFF)</strong> 
            will be officially announced after the completion of jury evaluations.
          </p>

          <p className="text-lg leading-relaxed mt-4 opacity-85">
            Our esteemed panel of national and international jury members is currently 
            reviewing submissions across all categories including International Competition, 
            National Cinema, Odia Panorama, AI Cinema, and Documentary Films.
          </p>

          <p className="text-xl font-semibold mt-8 text-[#d4b98a]">
            Award results will be published soon.
          </p>

          <p className="text-sm mt-2 opacity-70">
            Please check back shortly or follow our official updates.
          </p>
        </div>

        {/* Footer Note */}
        <p className="mt-10 text-xs opacity-70 tracking-wide">
          © {new Date().getFullYear()} Bhubaneswar International Film Festival
        </p>
      </div>
    </div>
  );
}

export default Awards;