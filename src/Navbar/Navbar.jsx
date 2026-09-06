import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/logo2.jpeg";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    {
      label: "SUBMISSION GUIDELINES",
      path: "/submission-guidelines",
    },
    {
      label: "AWARDS",
      path: "/awards",
    },
    {
      label: "SCHEDULE",
      path: "/schedule",
    },
    {
      label: "DELEGATE REGISTRATION",
      path: "/delegate-registration",
    },
    // {
    //   label: "ARCHIVE",
    //   path: "/archive",
    // },
    {
      label: "CONTACT",
      path: "/contact",
    },
  ];

  return (
    <nav className="w-full bg-[#223336] text-[#faf7f2] shadow-lg border-b border-[#ffffff22] sticky top-0 left-0 z-[9999] backdrop-blur-lg">
      <div className="max-w-8xl mx-auto px-6 lg:px-26 flex items-center justify-between relative">

        {/* LOGO */}
        <Link
          to="/logoDescription"
          className="flex items-center space-x-3"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={Logo}
            alt="BIFF Logo"
            className="h-20 w-auto object-contain drop-shadow-lg"
          />
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <div className="hidden lg:flex items-center  space-x-9 font-medium text-md">

          {/* HOME */}
          <Link
            to="/"
            className="hover:text-[#d4b98a] transition duration-200"
          >
            HOME
          </Link>

          {/* ABOUT & FILM SELECTION */}
          <Link
            to="/aboutpage"
            className="hover:text-[#d4b98a] transition duration-200 whitespace-nowrap"
          >
            ABOUT & FILM SELECTION
          </Link>

          {/* OTHER NAV LINKS */}
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="hover:text-[#d4b98a] transition duration-200 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          className="lg:hidden text-[#faf7f2] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <div className="space-y-1.5">
            <div className="w-7 h-[2px] bg-[#faf7f2]" />
            <div className="w-7 h-[2px] bg-[#faf7f2]" />
            <div className="w-7 h-[2px] bg-[#faf7f2]" />
          </div>
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#223336] text-[#faf7f2] border-t border-[#ffffff22] pb-4">

          {/* HOME */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] hover:text-[#d4b98a] transition"
          >
            HOME
          </Link>

          {/* ABOUT & FILM SELECTION */}
          <Link
            to="/aboutpage"
            onClick={() => setMobileOpen(false)}
            className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] hover:text-[#d4b98a] transition"
          >
            ABOUT & FILM SELECTION
          </Link>

          {/* OTHER LINKS */}
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] hover:text-[#d4b98a] transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;