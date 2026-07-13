import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { heroData } from "../data/portfolioData";
import airoboImg from "../assets/ai_robot.png";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const roles = heroData.typingRoles;

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      if (!isDeleting) {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(80);

        if (text === fullText) {
          setIsDeleting(true);
          setTypingSpeed(2000); // pause at the end
        }
      } else {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(45);

        if (text === "") {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
          setTypingSpeed(500); // pause before typing next
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles, typingSpeed]);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 px-6 md:px-12 relative overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Information */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-cyan-accent font-display font-semibold text-lg md:text-xl tracking-wider mb-2">
              WELCOME TO MY SPACE
            </h4>
            <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-4 text-white">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent text-glow-cyan">Pradeep Kattamuri</span>
            </h1>

            {/* Dynamic Typing Title */}
            <div className="h-8 md:h-12 flex items-center justify-center lg:justify-start mb-6">
              <span className="text-xl md:text-3xl font-display font-medium text-gray-300">
                {text}
              </span>
              <span className="typing-cursor" />
            </div>

            <p className="text-gray-400 font-sans text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
              {heroData.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <a
                href={heroData.resumeUrl}
                {...(heroData.resumeUrl.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : { download: "Pradeep_Kattamuri_Resume.pdf" })}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-display font-semibold transition-all duration-300 text-center text-white bg-gradient-to-r from-cyan-accent to-purple-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-transparent hover-trigger cursor-none"
              >
                {heroData.resumeUrl.startsWith("http") ? "View Resume" : "Download Resume"}
              </a>
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-display font-semibold transition-all duration-300 text-center text-cyan-accent hover:text-white glass-panel border-cyan-accent/20 hover:border-cyan-accent/50 hover:bg-cyan-accent/5 hover-trigger cursor-none"
              >
                Contact Me
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center justify-center lg:justify-start space-x-6">
              {heroData.socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-400 transition-all duration-300 hover:scale-125 cursor-none hover-trigger ${social.color}`}
                    title={social.name}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Graphic Avatar */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative"
          >
            {/* Ambient background glow behind picture */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-cyan-accent to-purple-accent opacity-30 blur-2xl animate-pulse duration-3000" />

            {/* Spinning/pulsing neon border box */}
            <div className="relative group hover-trigger">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyan-accent via-purple-accent to-cyan-accent opacity-75 blur-[2px] group-hover:opacity-100 animate-spin duration-[20s] transition-opacity" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-dark/90 p-1.5 flex items-center justify-center overflow-hidden">
                <img
                  src={airoboImg}
                  alt="Pradeep Kattamuri"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
