import React from "react";

function Schedule() {
  return (
    <section className="w-full min-h-[60vh] flex items-center justify-center bg-[#0b0b0d] text-center px-6">

      <div className="max-w-3xl">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-6">
          Festival Schedule
        </h2>

        {/* Divider */}
        <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto mb-8 rounded-full"></div>

        {/* Premium Text */}
        <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
          The official schedule for the{" "}
          <span className="text-amber-400 font-semibold">
            Bhubaneswar International Film Festival 2026
          </span>{" "}
          will be held from 15th to 17th  October 2026 at  Odissi Research Centre
        </p>

        <p className="text-gray-400 mt-4 leading-relaxed">
          Prepare to experience a thoughtfully curated journey of global cinema,
          insightful discussions, masterclasses, and cultural showcases —
          designed to inspire, engage, and connect audiences from around the world.
        </p>

        {/* Highlight Line */}
        <p className="mt-6 text-amber-400 italic text-lg">
          Stay tuned — an extraordinary cinematic experience awaits.
        </p>
      </div>
    </section>
  );
}

export default Schedule;