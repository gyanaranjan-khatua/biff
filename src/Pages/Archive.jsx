import React from "react";
import archiveImg from "../assets/logo.jpeg"; // ✅ Your full-page image

function Archive() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center relative"
      style={{ backgroundImage: `url(${archiveImg})` }}
    >
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* PAGE CONTENT */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
          Festival Archive
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mt-6 max-w-3xl mx-auto leading-relaxed drop-shadow">
          Explore past editions of the Bhubaneswar International Film Festival —
          films, events, guests, and the cinematic journey that shaped BIFF’s 
          legacy over the years.
        </p>
      </div>
    </div>
  );
}

export default Archive;