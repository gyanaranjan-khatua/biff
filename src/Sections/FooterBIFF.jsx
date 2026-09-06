"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaGlobe,
  FaLinkedin,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import biffLogo from "../assets/logo.jpeg";
import FloatingPaymentButton from "../Components/FloatingPaymentButton";

function FooterBIFF() {
  const [open, setOpen] = useState(false); // ✅ popup state

  const socialLinks = [
    { icon: FaFacebookF, href: "https://www.facebook.com/profile.php?id=61588072505298" },
    { icon: FaInstagram, href: "https://www.instagram.com/info.biff2026" },
    { icon: FaTwitter, href: "https://x.com/InfoBiff2026" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/company/112380908/admin/dashboard/" },
    { icon: FaEnvelope, href: "mailto:info.biff2026@gmail.com" },
    { icon: FaGlobe, href: "https://biff.co.in" },
  ];

  const quickLinks = [
    { name: "About BIFF", href: "/aboutpage" },
    { name: "Delegate Registration", href: "/delegate-registration" },
    { name: "Submission Guidelines", href: "/submission-guidelines" },
    { name: "Festival Schedule", href: "/schedule" },
    { name: "Winners", href: "/awards" },
    { name: "Contact Us", href: "/contact" },
  ];

  const filmSections = [
    { name: "International Competition", href: "/internationalCompetition" },
    { name: "National Competition", href: "/nationalCompetition" },
    { name: "Odia Cinema Panorama", href: "/odiaPanorama" },
    { name: "AI Film Festival", href: "/InternationalAi" },
    { name: "Short Films & Documentary", href: "/shortFilm" },
    { name: "Women Directors", href: "/womendirector" },
  ];

  return (
    <footer className="relative  bg-[#0b0b0d] text-yellow-400 border-t border-yellow-800 overflow-hidden">
      
      {/* Glow Background */}
<div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-80 pointer-events-none"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1 */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <img
            src={biffLogo}
            alt="BIFF Logo"
            className="mx-auto md:mx-0 w-40 mb-4"
          />
          <p className="text-yellow-300 text-sm leading-relaxed max-w-xs">
            Bhubaneswar International Film Festival —  
            Where Heritage Meets Artificial Intelligence,  
            and Cinema Finds a New Soul.
          </p>
        </motion.div>

        {/* Column 2 */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <h3 className="text-xl font-semibold text-yellow-500 mb-4 border-b border-yellow-700 inline-block pb-1">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <a href={link.href} className="hover:text-yellow-300 transition">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Column 3 */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <h3 className="text-xl font-semibold text-yellow-500 mb-4 border-b border-yellow-700 inline-block pb-1">
            Film Sections
          </h3>
          <ul className="space-y-2">
            {filmSections.map((section, i) => (
              <li key={i}>
                <a href={section.href} className="hover:text-yellow-300 transition">
                  {section.name}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Column 4 */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <h3 className="text-xl font-semibold text-yellow-500 mb-4">
            Contact & Social
          </h3>

          <div className="space-y-3 text-yellow-300 text-sm mb-6">
            <p className="flex gap-2"><FaEnvelope /> info@biff.co.in</p>
            <p className="flex gap-2"><FaPhoneAlt /> +91 9438157995</p>
            <p className="flex gap-2"><FaMapMarkerAlt /> Bhubaneswar, Odisha</p>
          </div>

          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-yellow-700 hover:border-yellow-400">
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* PAYMENT BUTTON */}
       <FloatingPaymentButton/>

      {/* Bottom */}
      <div className="border-t border-yellow-800 mx-6"></div>

      <div className="text-center py-6 text-yellow-500 text-sm">
        © {new Date().getFullYear()} BIFF. All Rights Reserved.
      </div>
    </footer>
  );
}

export default FooterBIFF;