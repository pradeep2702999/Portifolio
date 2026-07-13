import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCode, FaTerminal, FaLaptopCode, FaServer, FaDatabase, FaBrain 
} from "react-icons/fa";
import { skillsData } from "../data/portfolioData";

const filterTabs = [
  { id: "All", label: "All Skills", icon: FaCode },
  { id: "Languages", label: "Languages", icon: FaTerminal },
  { id: "Frontend", label: "Frontend Stack", icon: FaLaptopCode },
  { id: "Backend", label: "Backend", icon: FaServer },
  { id: "Databases", label: "Databases", icon: FaDatabase },
  { id: "AI/ML", label: "AI & ML", icon: FaBrain },
  { id: "Tools", label: "Dev Tools & OS", icon: FaTerminal }
];

const categoryMap = {
  "Languages": "Languages",
  "Frontend Stack": "Frontend",
  "Backend & Systems": "Backend",
  "Databases": "Databases",
  "AI & Machine Learning": "AI/ML",
  "Dev Tools & OS": "Tools"
};

const getHexColor = (colorClass) => {
  const match = colorClass?.match(/#([0-9a-fA-F]{6})/);
  if (match) {
    const hex = `#${match[1]}`;
    if (hex.toLowerCase() === "#000000") return "#8b5cf6"; // Flask override to purple
    if (hex.toLowerCase() === "#181717") return "#a8a29e"; // GitHub override to silver/grey
    return hex;
  }
  return "#06b6d4"; // default cyan accent
};

function SkillCard({ skill }) {
  const SkillIcon = skill.icon;
  const hexColor = getHexColor(skill.color);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 15 }}
      whileHover={{
        y: -4,
        borderTopColor: hexColor,
        borderColor: `${hexColor}35`,
        boxShadow: `0 8px 24px ${hexColor}10, 0 0 15px ${hexColor}12`,
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{
        borderTopColor: `${hexColor}25`,
      }}
      className="glass-panel p-4 py-5 rounded-xl border-white/5 border-t-2 transition-all duration-300 flex flex-col items-center justify-center text-center group/skill relative overflow-hidden cursor-none hover-trigger aspect-[1.1] w-full"
    >
      {/* Subtle hover radial glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover/skill:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 120%, ${hexColor}08, transparent 70%)`
        }}
      />

      {/* Category subtext tag */}
      <div 
        className="text-[8px] uppercase tracking-widest font-mono font-semibold transition-colors duration-300 mb-1 z-10"
        style={{ color: `${hexColor}b0` }}
      >
        {skill.tabId || "Tech"}
      </div>

      {/* Icon box */}
      <div 
        className="p-3 rounded-xl transition-all duration-300 mb-2.5 z-10 group-hover/skill:scale-105"
        style={{
          backgroundColor: `${hexColor}06`,
          border: `1px solid ${hexColor}12`,
          boxShadow: `inset 0 0 8px ${hexColor}05`
        }}
      >
        {SkillIcon && (
          <SkillIcon 
            className="text-2xl md:text-3xl transition-transform duration-500 group-hover/skill:scale-108"
            style={{ color: hexColor }}
          />
        )}
      </div>

      {/* Skill name */}
      <div className="text-gray-200 group-hover/skill:text-white transition-colors duration-300 text-xs md:text-sm font-bold tracking-wide font-display z-10">
        {skill.name}
      </div>

      {/* Micro-interaction: expanding accent line */}
      <div 
        className="h-[2px] w-0 group-hover/skill:w-6 transition-all duration-300 rounded-full mt-2 z-10"
        style={{ backgroundColor: hexColor }}
      />
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const getFilteredSkills = () => {
    const list = [];
    skillsData.forEach((cat) => {
      const tabId = categoryMap[cat.category] || "";
      cat.skills.forEach((skill) => {
        list.push({ ...skill, tabId, categoryName: cat.category });
      });
    });

    if (activeCategory === "All") return list;
    return list.filter((skill) => skill.tabId === activeCategory);
  };

  const filteredSkills = getFilteredSkills();

  return (
    <section
      id="skills"
      className="scroll-mt-24 py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-[#050a18]/40"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-cyan-accent/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-purple-accent/5 rounded-full blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-cyan-accent font-display font-semibold tracking-wider mb-2 text-sm uppercase"
          >
            Capabilities
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-white"
          >
            Technical Skills
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Categories Pills Filter Bar */}
        <div className="flex justify-start lg:justify-center items-center overflow-x-auto scrollbar-none pb-8 mb-8 space-x-3 max-w-full px-2">
          {filterTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2.5 rounded-full border text-xs md:text-sm font-semibold transition-all duration-300 shrink-0 flex items-center space-x-2 cursor-none hover-trigger relative focus:outline-none ${
                  isActive
                    ? "text-white border-purple-accent/40 bg-purple-accent/20 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                    : "text-gray-400 border-white/5 bg-dark/60 hover:text-white hover:border-white/10"
                }`}
              >
                <TabIcon size={14} className={isActive ? "text-cyan-accent animate-pulse" : "text-gray-500"} />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activePillGlow"
                    className="absolute inset-0 border border-purple-accent/60 rounded-full pointer-events-none"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Individual Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
