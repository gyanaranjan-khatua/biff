import React from "react";

function Media() {
  return (
    <div className="w-full min-h-screen bg-[#faf7f2] text-[#131b1c] py-20 px-6">
      
      {/* HEADER */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-bold tracking-wide text-[#b38b2e]">
          MEDIA & PRESS
        </h1>
        <p className="mt-6 text-lg text-[#3a3a3a] leading-relaxed">
          The Media & Press section of the Bhubaneswar International Film Festival (BIFF)
          is the official resource hub for journalists, film critics, influencers, bloggers,
          and media professionals covering the festival. Here you can access BIFF’s latest
          announcements, photographs, videos, and apply for official press accreditation.
        </p>
      </div>

      {/* CONTENT GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* PRESS RELEASES */}
        <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8 shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-[#b38b2e] mb-4">
            Press Releases
          </h2>
          <p className="text-[#333] leading-relaxed mb-4">
            This section hosts all officially issued communications related to BIFF 2025.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#444]">
            <li>Festival announcements & schedules</li>
            <li>Film selections (Odia, Indian & AI Cinema)</li>
            <li>Jury members & guest announcements</li>
            <li>Workshops, panels & masterclasses</li>
            <li>Partnerships & sponsorship updates</li>
            <li>Awards & winners declarations</li>
          </ul>
          <p className="mt-4 text-sm text-[#666]">
            Downloadable PDFs, embedded photos, media quotes, and print-ready formats.
          </p>
        </div>

        {/* PHOTOS */}
        <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8 shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-[#b38b2e] mb-4">
            Photos
          </h2>
          <p className="text-[#333] leading-relaxed mb-4">
            A curated visual archive capturing BIFF’s most memorable moments.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#444]">
            <li>Opening & Closing Ceremonies</li>
            <li>Red Carpet & Celebrity Walks</li>
            <li>Film screenings & cultural performances</li>
            <li>AI Cinema showcases</li>
            <li>Workshops, panels & press conferences</li>
            <li>Behind-the-scenes moments</li>
          </ul>
          <p className="mt-4 text-sm text-[#666]">
            High-resolution images for print and social media, with usage credits.
          </p>
        </div>

        {/* VIDEOS */}
        <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8 shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-[#b38b2e] mb-4">
            Videos
          </h2>
          <p className="text-[#333] leading-relaxed mb-4">
            The BIFF video archive showcases the cinematic journey of the festival.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#444]">
            <li>Official festival promo & signature film</li>
            <li>Opening & closing ceremony highlights</li>
            <li>Filmmaker interviews</li>
            <li>Masterclasses & panel highlights</li>
            <li>Daily festival diaries & after-movie</li>
            <li>AI Cinema showcase snippets</li>
          </ul>
          <p className="mt-4 text-sm text-[#666]">
            Available in HD & 4K with media-friendly downloadable edits.
          </p>
        </div>

        {/* MEDIA ACCREDITATION */}
        <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8 shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-[#b38b2e] mb-4">
            Media Accreditation
          </h2>
          <p className="text-[#333] leading-relaxed mb-4">
            Accredited media gain access to screenings, press conferences, red carpet
            events, interviews, and the BIFF Press Room.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#444]">
            <li>Journalists & film critics</li>
            <li>Photojournalists & videographers</li>
            <li>Bloggers, YouTubers & digital creators</li>
            <li>OTT & entertainment reporters</li>
            <li>Film research scholars</li>
          </ul>
          <p className="mt-4 text-sm text-[#666]">
            Apply online with documents · Approval within 7 working days · Subject to BIFF guidelines.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Media;
