"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

// Images (make sure these exist in your assets folder)
import slide1 from "../assets/hero1.jpeg";
import slide2 from "../assets/hero2.jpeg";
import slide3 from "../assets/hero3.jpeg"; // ✅ add one more image
import logo from "../assets/logo2.jpeg"; // ✅ add one more image

// ✅ NEW SLIDES CONTENT (your 3 taglines)
const slides = [
  {
    id: 1,
    image: slide1,
    title: "BIFF 2026 1st Edition",
    heading: "BIFF 2026 — Where Global Cinema Meets Cultural Soul.",
    text: "Film Entries Now Open | Submission Deadline: 15th to 17th December,2026 | Odissi Research Centre",
    button: "Submit Film",
    link: "/submit",
  },
  {
    id: 2,
    image: slide2,
    title: "Bhubaneswar International Film Festival 2026",
    heading:
      "Bhubaneswar International Film Festival 2026 — Celebrating Stories Beyond Borders.",
    text: "Call for Film Entries Open | Submit by  15th to 17th December,2026 | Odissi Research Centre",
    button: "Explore Festival",
    link: "/festival",
  },
  {
    id: 3,
    image: slide3,
    title: "BIFF 2026 Vision",
    heading:
      "BIFF 2026 — Inspiring Cinema, Connecting Cultures, Creating Futures.",
    text: "Film Entry Deadline: 15th to 17th December,  2026 | Showcase Your Vision to the World | Odissi Research Centre",
    button: "Apply Now",
    link: "/submit",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className="relative w-full h-[90vh] overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={slides[current].id}
          className="absolute w-full h-full"
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -120 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <img
            src={slides[current].image}
            alt={slides[current].heading}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#0f172a]/50  flex flex-col items-center justify-center text-center px-4">

            {/* Subtitle */}
                      <img src={logo} alt="BIFF Logo" className="h-30 w-auto rounded-xl  object-contain drop-shadow-lg" />
            <motion.h4
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-amber-300 text-lg md:text-xl mb-3 font-semibold tracking-widest uppercase"
            >
              {slides[current].title}
            </motion.h4>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold font-serif mb-5 leading-tight shimmer-heading max-w-4xl"
            >
              {slides[current].heading}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-gray-200 text-lg md:text-xl font-medium max-w-2xl mb-8"
            >
              {slides[current].text}
            </motion.p>

            {/* Button */}
            {/* <Link to={slides[current].link}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-8 py-3 rounded-full font-semibold shadow-xl hover:shadow-amber-500/40 transition-all duration-300"
              >
                {slides[current].button}
              </motion.button>
            </Link> */}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-amber-400 text-white p-3 rounded-full shadow-md transition"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-amber-400 text-white p-3 rounded-full shadow-md transition"
      >
        <ChevronRight size={26} />
      </button>

      {/* Shimmer Effect */}
      <style jsx>{`
        .shimmer-heading {
          background: linear-gradient(90deg, #fff4cc, #ffd700, #fff4cc, #b8860b);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmerMove 3s linear infinite;
        }
        @keyframes shimmerMove {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
}