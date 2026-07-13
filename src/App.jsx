import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";

// Components
import MouseFollower from "./components/MouseFollower";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import AnimatedBlob from "./components/AnimatedBlob";

// Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";

import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Expose globally so modals can stop/start Lenis
    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Turn off loading screen after short delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {/* Loading Loader Animation */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#030712] z-[9999] flex flex-col items-center justify-center pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex flex-col items-center"
            >
              {/* Glowing spinning loader */}
              <div className="w-16 h-16 rounded-full border-2 border-cyan-accent/20 border-t-cyan-accent border-r-purple-accent animate-spin mb-4" />
              
              {/* Logo branding display */}
              <h1 className="font-display text-2xl font-bold tracking-widest text-white">
                P<span className="text-cyan-accent">K</span><span className="text-purple-accent">.</span>
              </h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.5 }}
                className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-4"
              >
                Initializing Workspace
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container */}
      {!isLoading && (
        <div className="relative min-h-screen bg-dark text-gray-300 antialiased selection:bg-cyan-accent/30 selection:text-white overflow-hidden">
          {/* Subtle Grid Overlay Graphic */}
          <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0" />
          
          {/* Animated Background blobs */}
          <AnimatedBlob />
          
          {/* Custom Mouse Follower Glow Dot */}
          <MouseFollower />
          
          {/* Top Scroll percentage indicator */}
          <ScrollProgress />
          
          {/* Back to top floating indicator button */}
          <ScrollToTop />
          
          {/* Navigation Header */}
          <Navbar />
          
          {/* Content sections wrapper */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />

            <Contact />
          </main>
          
          {/* Footer details */}
          <Footer />
        </div>
      )}
    </>
  );
}
