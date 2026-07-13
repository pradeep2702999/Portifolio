import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Journey" },
  { id: "contact", label: "Contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  // Scroll tracking for Navbar background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -50% 0px", // Detect sections in the middle of viewport
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => {
      navLinks.forEach((link) => {
        const el = document.getElementById(link.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Theme toggle execution
  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
    document.documentElement.classList.toggle("light-theme");
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Direct smooth scroll matching Lenis instance
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${isScrolled
          ? "py-3 bg-dark/85 backdrop-blur-md border-white/5 shadow-lg shadow-black/50"
          : "py-6 bg-transparent border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Animated Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "hero")}
          className="flex items-center space-x-2 font-display text-2xl font-bold tracking-wider hover-trigger text-white"
        >
          <span>P</span>
          <span className="text-cyan-accent">K</span>
          <span className="text-purple-accent">.</span>
        </a>

        {/* Desktop Menu Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`text-sm font-medium transition-colors hover-trigger relative py-1 ${activeSection === link.id
                  ? "text-cyan-accent font-semibold"
                  : "text-gray-400 hover:text-white"
                }`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-accent to-purple-accent rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full glass-panel hover-trigger border-white/10 hover:border-cyan-accent/30 text-gray-300 hover:text-cyan-accent transition-all duration-300 focus:outline-none cursor-none"
            aria-label="Toggle Theme"
          >
            {isLightMode ? <FaMoon size={16} /> : <FaSun size={16} />}
          </button>
        </div>

        {/* Mobile Toggle & Theme Buttons */}
        <div className="flex lg:hidden items-center space-x-4">
          {/* Theme Button Mobile */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass-panel border-white/10 text-gray-300 transition-all cursor-none"
            aria-label="Toggle Theme"
          >
            {isLightMode ? <FaMoon size={15} /> : <FaSun size={15} />}
          </button>

          {/* Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-300 hover:text-cyan-accent transition-colors focus:outline-none cursor-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full glass-panel border-x-0 border-b border-t border-white/5 bg-dark/95 backdrop-blur-xl absolute top-full left-0 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-base font-medium py-1 border-b border-white/5 ${activeSection === link.id
                      ? "text-cyan-accent font-semibold"
                      : "text-gray-300"
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
