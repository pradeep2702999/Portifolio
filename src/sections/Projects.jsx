import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { projectsData } from "../data/portfolioData";

function ProjectCard({ project, onOpenDetails, projectVariants }) {
  const previewImage = project.images[0];
  const displayTech = project.tech.slice(0, 3);
  const remainingCount = project.tech.length - 3;

  return (
    <motion.div
      variants={projectVariants}
      whileHover={{
        y: -6,
        borderColor: "rgba(139, 92, 246, 0.3)",
        boxShadow: "0 12px 30px rgba(139, 92, 246, 0.15)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={() => onOpenDetails(project)}
      className="glass-panel rounded-2xl overflow-hidden border-white/5 transition-all duration-300 flex flex-col group cursor-none hover-trigger h-full max-w-[360px] mx-auto w-full"
    >
      {/* Top Image Preview */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent z-10 opacity-70 pointer-events-none" />
        <img
          src={previewImage}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Card Details */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-xl font-display font-bold text-white mb-3.5 tracking-wide group-hover:text-purple-accent transition-colors duration-300">
          {project.title}
        </h3>

        {/* Tech Badges Row */}
        <div className="flex flex-wrap gap-2 mb-4">
          {displayTech.map((badge, bIdx) => (
            <span
              key={bIdx}
              className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-purple-accent/10 border border-purple-accent/20 text-purple-accent font-sans"
            >
              {badge}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-purple-accent/10 border border-purple-accent/20 text-purple-accent font-sans">
              +{remainingCount} more
            </span>
          )}
        </div>

        {/* Truncated Description */}
        <p className="text-gray-400 font-sans text-sm leading-relaxed mb-6 line-clamp-2 flex-grow">
          {project.description}
        </p>

        {/* View Details Link */}
        <div className="flex items-center space-x-1.5 text-xs font-bold text-purple-accent tracking-wider uppercase group/link pt-4 border-t border-white/5 mt-auto">
          <span>View Details</span>
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectDetailsModal({ project, onClose }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      {/* Modal Backdrop Click Handler */}
      <div className="absolute inset-0 z-10 cursor-none" onClick={onClose} />
      {/* Modal Container — definite height constraint so children can scroll when content overflows */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="glass-panel w-full max-w-5xl h-[85vh] md:h-[600px] rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.2)] flex flex-col md:flex-row relative z-20 overflow-hidden cursor-none"
      >        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-none hover-trigger focus:outline-none"
          aria-label="Close modal"
        >
          <FaTimes size={14} />
        </button>

        {/* Left Column: Carousel Image Slider */}
        <div className="w-full md:w-1/2 p-6 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-white/5 bg-black/20 overflow-y-auto overscroll-contain scrollbar-none" data-lenis-prevent>
          <div className="relative h-[200px] sm:h-[260px] md:h-[320px] w-full rounded-2xl overflow-hidden shadow-lg border border-white/5 bg-dark/60 group/image">
            <img
              src={project.images[currentIdx]}
              alt={`${project.title} - Preview ${currentIdx + 1}`}
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            
            {/* Arrows */}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-dark/80 border border-white/10 text-white hover:bg-purple-accent hover:text-white transition-all cursor-none hover-trigger focus:outline-none"
                  aria-label="Previous slide"
                >
                  <FaChevronLeft size={10} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-dark/80 border border-white/10 text-white hover:bg-purple-accent hover:text-white transition-all cursor-none hover-trigger focus:outline-none"
                  aria-label="Next slide"
                >
                  <FaChevronRight size={10} />
                </button>
              </>
            )}
          </div>

          {/* Dots Pagination */}
          {project.images.length > 1 && (
            <div className="flex space-x-1.5 mt-4">
              {project.images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(dotIdx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-none hover-trigger focus:outline-none ${
                    currentIdx === dotIdx ? "bg-purple-accent w-4" : "bg-white/20"
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Project Info Details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col flex-1 md:h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
          <div className="space-y-6">
            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-wide leading-tight">
              {project.title}
            </h3>

            {/* Complete Tech Badges List */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((badge, bIdx) => (
                <span
                  key={bIdx}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-accent/10 border border-purple-accent/20 text-purple-accent font-sans"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed">
              {project.description}
            </p>

            {/* Key Features Bullet List */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs md:text-sm font-semibold tracking-wider text-white uppercase font-display">
                  Key Features
                </h4>
                <ul className="space-y-2.5 font-sans text-sm text-gray-400">
                  {project.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start">
                      <span className="text-purple-accent mr-2.5 select-none font-extrabold">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Modal Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 mt-6 border-t border-white/5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-accent hover:bg-purple-accent/80 text-white font-semibold transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(139,92,246,0.3)] shadow-purple-accent/20 cursor-none hover-trigger focus:outline-none"
            >
              <FaGithub size={16} />
              <span>Source Code</span>
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-gray-300 hover:text-white transition-all duration-300 flex items-center justify-center space-x-2 cursor-none hover-trigger focus:outline-none"
            >
              <FaExternalLinkAlt size={14} />
              <span>Live Demo</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Lock background scroll when modal is open (including Lenis smooth scroll)
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [selectedProject]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      id="projects"
      className={`py-24 px-6 md:px-12 relative border-t border-white/5 ${
        selectedProject ? "z-50" : "z-10"
      }`}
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
            My Creations
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={idx}
              project={project}
              onOpenDetails={setSelectedProject}
              projectVariants={projectVariants}
            />
          ))}
        </motion.div>
      </div>

      {/* Overlay Details Modal portal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
