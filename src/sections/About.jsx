import React from "react";
import { motion } from "framer-motion";
import { aboutData } from "../data/portfolioData";
import ProfileImg from "../assets/profile.png";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-cyan-accent font-display font-semibold tracking-wider mb-2 text-sm uppercase"
          >
            My Story
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-white"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto mt-4 rounded-full"
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column - Biography */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h3
              variants={itemVariants}
              className="text-xl md:text-2xl font-display font-semibold text-white"
            >
              Passionate Computer Science Student & Aspiring AI Engineer
            </motion.h3>
            <motion.p
              variants={itemVariants}
              className="text-gray-400 font-sans text-base md:text-lg leading-relaxed"
            >
              {aboutData.bio}
            </motion.p>
            {/* <motion.p
              variants={itemVariants}
              className="text-gray-400 font-sans text-base md:text-lg leading-relaxed"
            >
              I spend much of my free time solving complex algorithmic challenges and optimizing data structures. My interest lies at the intersection of AI, Machine Learning, and traditional backend software development, enabling me to build full-scale solutions that can reason with data.
            </motion.p> */}

            {/* Sub-lists for DSA & ML interest badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 pt-2">
              <span className="px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent">
                MERN Stack
              </span>
              <span className="px-4 py-2 text-xs font-semibold rounded-lg bg-purple-accent/10 border border-purple-accent/20 text-purple-accent">
                DSA Problem Solver
              </span>
              <span className="px-4 py-2 text-xs font-semibold rounded-lg bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent">
                AI & Machine Learning
              </span>
              <span className="px-4 py-2 text-xs font-semibold rounded-lg bg-purple-accent/10 border border-purple-accent/20 text-purple-accent">
                Backend Development
              </span>
            </motion.div>
          </div>

          {/* Right Column - Beautiful Framed Photo */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              variants={itemVariants}
              className="relative group w-full max-w-[340px] aspect-square cursor-none hover-trigger"
            >
              {/* Decorative background glow blobs */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-accent to-purple-accent rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-500 group-hover:duration-200" />

              {/* Main image container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-dark/40 backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.02]">
                <img
                  src={ProfileImg}
                  alt="Pradeep Kattamuri"
                  className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500 select-none pointer-events-none"
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Small floating border accents */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-r-2 border-b-2 border-purple-accent rounded-br-3xl pointer-events-none transition-all duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1" />
              <div className="absolute -top-3 -left-3 w-16 h-16 border-l-2 border-t-2 border-cyan-accent rounded-tl-3xl pointer-events-none transition-all duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
