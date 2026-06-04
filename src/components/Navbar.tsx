import React, { useEffect, useState } from "react";

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-all duration-300 pointer-events-auto ${
          isScrolled ? "shadow-md shadow-black/40 bg-surface/90 border-white/15" : ""
        }`}
      >
        {/* 1. Logo */}
        <button
          onClick={() => onNavClick("home")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 overflow-hidden group"
          aria-label="Home Logo"
        >
          {/* Animated Accent Gradient border wrapper */}
          <div
            className={`absolute inset-0 rounded-full transition-transform duration-700 ease-in-out ${
              logoHovered ? "rotate-180" : "rotate-0"
            }`}
            style={{
              background: "linear-gradient(90deg, #89AACC 0%, #4E85BF 100%)",
              padding: "1.5px"
            }}
          >
            <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
              <span className="font-display italic text-[13px] text-text-primary font-bold">
                PS
              </span>
            </div>
          </div>
        </button>

        {/* 2. Divider (hidden on mobile) */}
        <div className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* 3. Nav Links */}
        <div className="flex items-center gap-1 sm:gap-2">
          {["Home", "About", "Work", "Skills", "Connect"].map((link) => {
            const sectionId = link.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <button
                key={link}
                onClick={() => onNavClick(sectionId)}
                className={`text-[11px] sm:text-xs font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-text-primary bg-stroke/70 font-semibold shadow-[0_0_0_1px_rgba(255,255,255,0.12)] scale-105"
                    : "text-muted hover:text-text-primary hover:bg-stroke/40"
                }`}
              >
                {link}
              </button>
            );
          })}
        </div>

      </div>
    </nav>
  );
};
