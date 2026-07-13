import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { heroData } from "../data/portfolioData";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-dark/95 border-t border-white/5 py-12 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
        
        {/* Left Column: Branding */}
        <div className="text-center md:text-left space-y-2">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, "hero")}
            className="inline-block font-display text-xl font-bold tracking-wider hover-trigger cursor-none text-white"
          >
            <span>P</span>
            <span className="text-cyan-accent">K</span>
            <span className="text-purple-accent">.</span>
          </a>
          <p className="text-xs text-gray-500 font-sans">
            Designing solutions, optimizing systems, training neural networks.
          </p>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-gray-400">
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, "about")}
            className="hover:text-cyan-accent transition-colors duration-300 hover-trigger cursor-none"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleLinkClick(e, "skills")}
            className="hover:text-cyan-accent transition-colors duration-300 hover-trigger cursor-none"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleLinkClick(e, "projects")}
            className="hover:text-cyan-accent transition-colors duration-300 hover-trigger cursor-none"
          >
            Projects
          </a>
          <a
            href="#experience"
            onClick={(e) => handleLinkClick(e, "experience")}
            className="hover:text-cyan-accent transition-colors duration-300 hover-trigger cursor-none"
          >
            Experience
          </a>
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="hover:text-cyan-accent transition-colors duration-300 hover-trigger cursor-none"
          >
            Contact
          </a>
        </div>

        {/* Right: Socials */}
        <div className="flex items-center space-x-5 text-gray-400">
          {heroData.socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-all duration-300 hover:scale-125 cursor-none hover-trigger ${social.color}`}
                title={social.name}
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center">
        <p className="text-[10px] text-gray-600 font-sans">
          &copy; {currentYear} Pradeep Kattamuri. All Rights Reserved. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
