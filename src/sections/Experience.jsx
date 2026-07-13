import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { FaGraduationCap, FaBriefcase, FaFlask, FaLaptopCode } from "react-icons/fa";
import { experienceData } from "../data/portfolioData";

const iconMap = {
  education: FaGraduationCap,
  internship: FaBriefcase,
  research: FaFlask,
  project: FaLaptopCode
};

export default function Experience() {
  const containerRef = useRef(null);

  // Track scroll progress across the container for the vertical line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 80%"]
  });

  return (
    <section
      id="experience"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-[#050a18]/40"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-cyan-accent font-display font-semibold tracking-wider mb-2 text-sm uppercase"
          >

            A timeline of my academic and professional growth.
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-white"
          >
            Experience & Education
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Base Background Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 rounded-full" />

          {/* Glowing Animated Scroll Progress Line */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2.5px] bg-gradient-to-b from-cyan-accent to-purple-accent origin-top -translate-x-1/2 timeline-line-glow rounded-full"
          />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {experienceData.map((item, idx) => {
              const Icon = iconMap[item.type] || FaBriefcase;
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center">
                  {/* Glowing Node Circle */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center bg-dark border-2 text-sm ${item.type === "education"
                          ? "border-cyan-accent text-cyan-accent shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                          : "border-purple-accent text-purple-accent shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                        }`}
                    >
                      <Icon size={14} />
                    </motion.div>
                  </div>

                  {/* Left spacing for desktop (empty space) */}
                  <div className={`hidden md:block w-1/2 pr-12 text-right ${isEven ? "" : "order-2"}`} />

                  {/* Timeline Card */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-12 md:pr-0 ${isEven ? "md:pl-12" : "md:pr-12 md:pl-0 order-1"}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="glass-panel p-6 rounded-2xl border-white/5 hover:border-cyan-accent/10 hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] transition-all duration-300 relative cursor-none hover-trigger"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-accent/80 font-display block mb-1">
                        {item.period}
                      </span>
                      <h3 className="text-lg md:text-xl font-display font-bold text-white leading-tight">
                        {item.title}
                      </h3>
                      <h4 className="text-sm font-sans font-semibold text-purple-accent mb-4">
                        {item.institution}
                      </h4>

                      {/* Detail points list */}
                      <ul className="space-y-2 list-none">
                        {item.details.map((detail, dIdx) => (
                          <li key={dIdx} className="text-gray-400 font-sans text-xs md:text-sm leading-relaxed flex items-start">
                            <span className="text-cyan-accent mr-2 mt-1.5 inline-block w-1.5 h-1.5 rounded-full shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
