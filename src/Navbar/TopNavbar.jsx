import React from 'react';
// Replaced react-icons/fa and react-icons/si with pre-loaded lucide-react icons to resolve compilation errors.
import { 
  Phone, Mail, User, LogIn, Award, Film, Info, 
  Facebook, Instagram, Youtube, // New imports for social icons
} from 'lucide-react'; 

function Topnavbar() {
  return (
    // Use smaller padding on mobile (py-2) and revert to py-3 on larger screens
    <div className="bg-gradient-to-r from-yellow-500 via-amber-300 to-yellow-500 text-[#0b0b0d] text-xs sm:text-sm py-2 sm:py-3 px-4 shadow-lg">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-y-3 lg:gap-4">
        
        {/* Left Section: Event Motto & Submission Status */}
        {/* Ensure the left block centers on mobile, then aligns left on desktop */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-x-4 gap-y-1 font-medium">
          
          {/* Main Festival Motto - Larger font, consistent sizing */}
          <span className="flex items-center space-x-2 text-black animate-pulse-slow">
            <Film size={18} className="text-red-600" />
            {/* Using text-base for standard size, and tracking-wider for cinematic feel */}
            <span className="font-extrabold text-base lg:text-lg tracking-widest whitespace-nowrap">
                CELEBRATING GLOBAL CINEMA
            </span>
          </span>
          
          <span className="hidden sm:inline-block h-4 w-px bg-black/20"></span> {/* Divider */}
          
          {/* Submission Status Indicator - Consistent small size */}
          <h3
            className="inline-flex items-center px-3 py-0.5 rounded-full  text-black text-sm sm:text-lg font-bold 
                       hover:shadow-lg transition-all duration-300  group whitespace-nowrap"
          >
            <Info size={24} className="mr-1" />
            <span>Submissions Open: Dec 2025</span>
          </h3>
        </div>

        {/* Right Section: Contact & Auth Links */}
        {/* Ensure the right block is flexible and wraps/stacks nicely on mobile */}
        <div className="w-full lg:w-auto flex flex-wrap items-center justify-center lg:justify-end gap-x-4 gap-y-1 text-xs sm:text-sm">
          
          {/* Festival Help Desk Phone */}
          <a 
            href="tel:+919876543210" 
            className="flex items-center space-x-1.5 text-[#0b0b0d] hover:text-red-700 transition-colors duration-200"
            aria-label="Call Festival Helpdesk"
          >
            <Phone size={14} className="text-red-700" /> 
            <span>+91 9876 543 210</span>
          </a>
          
          {/* Festival Email - Use truncate class on smaller screens for safety */}
          <a
            href="mailto:contact@filmfestivalname.com"
            className="flex items-center space-x-1.5 text-[#0b0b0d] hover:text-red-700 transition-colors duration-200 max-w-full"
            aria-label="Email Festival"
          >
            <Mail size={14} className="text-red-700 flex-shrink-0" />
            {/* Added max-w-[150px] on mobile to prevent overflow, allowing it to wrap the next line if necessary */}
            <span className="truncate max-w-[180px] sm:max-w-none">contact@filmfestivalname.com</span>
          </a>

          {/* Social Icons - Hidden on mobile, shown on md+ */}
          <div className="hidden md:flex items-center gap-3 ml-2">
            <a href="#" className="text-[#0b0b0d] hover:text-red-700 transition-transform duration-100 hover:scale-110" aria-label="Facebook">
              <Facebook size={14} />
            </a>
            <a href="#" className="text-[#0b0b0d] hover:text-red-700 transition-transform duration-100 hover:scale-110" aria-label="Instagram">
              <Instagram size={14} />
            </a>
            <a href="#" className="text-[#0b0b0d] hover:text-red-700 transition-transform duration-100 hover:scale-110" aria-label="YouTube">
              <Youtube size={14} /> 
            </a>
            <a href="#" className="text-[#0b0b0d] hover:text-red-700 transition-transform duration-100 hover:scale-110" aria-label="Gmail">
              <Mail size={14} /> {/* Using Lucide Mail icon */}
            </a>
          </div>

          <span className="hidden lg:inline-block h-4 w-px bg-black/20 ml-2"></span> {/* Divider for auth links */}

          {/* Auth Links (often used for registration/passes) */}
          {/* <div className="flex gap-4">
            <a 
              href="/register"
              className="flex items-center space-x-1 text-[#0b0b0d] font-semibold hover:text-red-700 transition-colors duration-200"
            >
              <User size={14} />
              <span className="hidden sm:inline">Register</span>
            </a>
            <a 
              href="/login"
              className="flex items-center space-x-1 text-[#0b0b0d] font-semibold hover:text-red-700 transition-colors duration-200"
            >
              <LogIn size={14} />
              <span className="hidden sm:inline">Passes</span>
            </a>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default Topnavbar;