"use client";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Logo from "../assets/logo2.jpeg";

function Navbar() {
  const [openMegaMenu, setOpenMegaMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAboutMenu, setOpenAboutMenu] = useState(false);
  return (
    <nav className="w-full bg-[#223336] text-[#faf7f2] shadow-lg border-b border-[#ffffff22] sticky top-0 left-0 z-[9999] backdrop-blur-lg">
      <div className="max-w-8xl mx-auto px-6 flex items-center justify-between relative">

        {/* LOGO */}
        <Link to="/logoDescription" className="flex items-center space-x-3">
          <img src={Logo} alt="BIFF Logo" className="h-20 w-auto object-contain drop-shadow-lg" />
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center space-x-10 font-medium">

          {/* ABOUT */}
           <Link to="/" className="hover:text-[#d4b98a] transition">
            HOME
          </Link>
         {/* ABOUT DROPDOWN */}
<div
  className="relative"
  onMouseEnter={() => setOpenAboutMenu(true)}
  onMouseLeave={() => setOpenAboutMenu(false)}
>
  <button className="flex items-center space-x-1 hover:text-[#d4b98a] transition">
    <span>ABOUT</span>
    <ChevronDown size={18} />
  </button>

  {/* DROPDOWN */}
  <div
    className={`absolute left-0 top-full mt-3 w-[220px] bg-[#faf7f2] text-[#223336] rounded-lg shadow-xl border border-[#00000015]
    transition-all duration-300
    ${openAboutMenu ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}
    z-[9999]`}
  >
    <ul className="py-3 text-sm font-medium">
      <li>
        <Link
          to="/aboutpage"
          className="block px-5 py-2 hover:bg-[#f1ece3] hover:text-[#d4b98a] transition"
        >
          About BIFF
        </Link>
      </li>
      {/* <li>
        <Link
          to="/our-members"
          className="block px-5 py-2 hover:bg-[#f1ece3] hover:text-[#d4b98a] transition"
        >
          Our Members
        </Link>
      </li> */}
    </ul>
  </div>
</div>

          {/* FILM SELECTION */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMegaMenu(true)}
            onMouseLeave={() => setOpenMegaMenu(false)}
          >
            <button className="flex items-center space-x-1 hover:text-[#d4b98a] transition">
              <span>FILM SELECTION</span>
              <ChevronDown size={18} />
            </button>

            {/* MEGA MENU */}
            <div
              className={`absolute left-0 top-full mt-4 w-[900px] bg-[#faf7f2] text-[#223336] p-10 rounded-xl shadow-2xl border border-[#00000015] 
                transition-all duration-300 
                ${openMegaMenu ? "opacity-100 visible scale-100" : "opacity-0 invisible scale-95"} 
                z-[9999]`}
            >
              <h3 className="text-2xl font-bold mb-6 border-l-4 border-[#d4b98a] pl-3">
                FILM SELECTION
              </h3>

              <div className="grid grid-cols-2 gap-10">

                {/* COMPETITIVE */}
                <div>
                  <p className="font-semibold text-lg mb-3 underline underline-offset-4 decoration-[#d4b98a]">
                    COMPETITIVE SECTIONS
                  </p>
                  <ul className="space-y-3 text-sm opacity-90 leading-relaxed">
                    <li><Link to="/internationalCompetition" className="hover:text-[#d4b98a]">• International Competition</Link></li>
                    <li><Link to="/nationalCompetition" className="hover:text-[#d4b98a]">• National Competition – Indian Languages</Link></li>
                    <li><Link to="/odiaPanorama" className="hover:text-[#d4b98a]">• Odia Cinema Panorama</Link></li>
                    <li><Link to="/internationalAi" className="hover:text-[#d4b98a]">• International AI Film Festival</Link></li>
                    <li><Link to="/shortFilm" className="hover:text-[#d4b98a]">• Short Film & Documentary Competition</Link></li>
                  </ul>
                </div>

                {/* NON COMPETITIVE */}
                <div>
                  <p className="font-semibold text-lg mb-3 underline underline-offset-4 decoration-[#d4b98a]">
                    NON-COMPETITIVE SECTIONS
                  </p>
                  <ul className="space-y-3 text-sm opacity-90 leading-relaxed">
                    <li><Link to="/womendirector" className="hover:text-[#d4b98a]">• Women Directors</Link></li>
                    <li><Link to="/tribal" className="hover:text-[#d4b98a]">• Tribal & Indigenous Cinema</Link></li>
                    <li><Link to="/childrens" className="hover:text-[#d4b98a]">• Children’s Films</Link></li>
                    <li><Link to="/heritage" className="hover:text-[#d4b98a]">• Heritage & Culture Showcase</Link></li>
                    <li><Link to="/specialscreening" className="hover:text-[#d4b98a]">• Special Screenings</Link></li>
                    <li><Link to="/unregistered" className="hover:text-[#d4b98a]">• Unregistered Indian Cinema</Link></li>
                    <li><Link to="/earthAndEnvironment" className="hover:text-[#d4b98a]">• Life of Earth & Environment Cinema</Link></li>
                    <li><Link to="/retrospectives" className="hover:text-[#d4b98a]">• Tributes & Retrospectives</Link></li>
                  </ul>

                  {/* Downloads */}
                  <div className="mt-5">
                    <a
                      href="/noncompetition.pdf"
                      download
                      className="block mb-3 px-4 py-2 bg-amber-400 text-[#223336] font-semibold rounded hover:bg-[#c7a878] transition"
                    >
                      Non-Competitive PDF
                    </a>
                    <a
                      href="/nonform.docx"
                      download
                      className="block px-4 py-2 bg-[#d4b98a] text-[#223336] font-semibold rounded hover:bg-[#c7a878] transition"
                    >
                      📝 Submission Form (Non-Competitive)
                    </a>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* OTHER NAV LINKS (AUTO-GENERATED PATHS) */}
          {[
            "SUBMISSION GUIDELINES",
            "AWARDS",
            "SCHEDULE",
            "DELEGATE REGISTRATION",
            "ARCHIVE",
            "CONTACT",
          ].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="hover:text-[#d4b98a] transition"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* MOBILE BUTTON */}
        <button className="lg:hidden text-[#faf7f2]" onClick={() => setMobileOpen(!mobileOpen)}>
          <div className="space-y-1">
            <div className="w-6 h-[2px] bg-[#faf7f2]"></div>
            <div className="w-6 h-[2px] bg-[#faf7f2]"></div>
            <div className="w-6 h-[2px] bg-[#faf7f2]"></div>
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#223336] text-[#faf7f2] border-t border-[#ffffff22] pb-6">

             <Link
            to="/"
            className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] transition"
          >
            HOME
          </Link>
          <Link
            to="/aboutpage"
            className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] transition"
          >
            ABOUT
          </Link>

          {/* Film Selection Mobile */}
          <details className="p-5 border-b border-[#ffffff22]">
            <summary className="cursor-pointer text-lg font-medium">Film Selection</summary>

            <div className="mt-4 space-y-4 pl-2">

              <p className="font-semibold text-[#d4b98a]">COMPETITIVE SECTIONS</p>
              <ul className="text-sm opacity-90 space-y-2">
                <li><Link to="/internationalCompetition">• International Competition</Link></li>
                <li><Link to="/nationalCompetition">• National Competition</Link></li>
                <li><Link to="/odiaPanorama">• Odia Cinema Panorama</Link></li>
                <li><Link to="/internationalAi">• AI Film Festival</Link></li>
                <li><Link to="/shortFilm">• Short Films & Documentary</Link></li>
              </ul>

              <p className="font-semibold text-[#d4b98a] mt-4">NON-COMPETITIVE</p>
              <ul className="text-sm opacity-90 space-y-2">
                <li><Link to="/womendirector">• Women Directors</Link></li>
                <li><Link to="/tribal">• Tribal & Indigenous Cinema</Link></li>
                <li><Link to="/childrens">• Children’s Films</Link></li>
                <li><Link to="/heritage">• Heritage & Culture Showcase</Link></li>
                <li><Link to="/specialscreening">• Special Screenings</Link></li>
                <li><Link to="/unregistered">• Unregistered Indian Cinema</Link></li>
                <li><Link to="/earthAndEnvironment">• Life of Earth & Environment</Link></li>
                <li><Link to="/retrospectives">• Tributes & Retrospectives</Link></li>
              </ul>

              {/* Downloads */}
              <div className="mt-5">
                <a
                  href="/noncompetition.docx"
                  download
                  className="block mb-3 px-4 py-2 bg-amber-300 text-[#223336] font-semibold rounded"
                >
                  📄 Non-Competitive PDF
                </a>
                <a
                  href="/nonform.docx"
                  download
                  className="block px-4 py-2 bg-amber-300 text-[#223336] font-semibold rounded"
                >
                  📝 Submission Form (Non-Competitive)
                </a>
              </div>

            </div>
          </details>

          {/* OTHER LINKS */}
          {[
            "Submission Guidelines",
            "AWARDS",
            "Schedule",
            "Delegate Registration",
            "Archive",
            "Contact",
          ].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="block px-6 py-4 border-b border-[#ffffff22] hover:bg-[#1a252d] transition"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;