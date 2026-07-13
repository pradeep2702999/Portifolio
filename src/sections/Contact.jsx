import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaInstagram, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'sending', 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    emailjs
      .sendForm(
        "service_acdrqwi",
        "template_epn6wy8",
        formRef.current,
        "Y6UlZpzBRngzCpBWQ"
      )
      .then(
        () => {
          setStatus("success");
          setFormData({ name: "", email: "", subject: "", message: "" });
        },
        (error) => {
          console.error("EmailJS sending error: ", error);
          setStatus("error");
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-[#050a18]/40"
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
            Get In Touch
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-extrabold text-white"
          >
            Contact Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Let's Connect!
              </h3>
              <p className="text-gray-400 font-sans leading-relaxed text-sm md:text-base">
                Whether you're here to collaborate, share an idea, ask a question, or simply say hi, I'd be happy to hear from you! 👋
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {/* Email Card */}
              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border-white/5 hover:border-cyan-accent/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent">
                  <FaEnvelope size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Email Me</span>
                  <a href="mailto:[pradeepkattamuri@gmail.com]" className="text-sm font-semibold text-white hover:text-cyan-accent transition-colors cursor-none hover-trigger">
                    pradeepkattamuri1@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border-white/5 hover:border-purple-accent/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-purple-accent/10 border border-purple-accent/20 text-purple-accent">
                  <FaPhone size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Call Me</span>
                  <a href="tel:+910000000000" className="text-sm font-semibold text-white hover:text-purple-accent transition-colors cursor-none hover-trigger">
                    +91 91828 92374
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-center space-x-4 p-4 glass-panel rounded-xl border-white/5 hover:border-cyan-accent/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent">
                  <FaMapMarkerAlt size={18} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Location</span>
                  <span className="text-sm font-semibold text-white">Visakhapatnam, Andhra pradesh, India</span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-6">
              <a
                href="https://github.com/pradeep2702999"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl glass-panel border-white/5 hover:border-cyan-accent/30 text-gray-400 hover:text-cyan-accent transition-all cursor-none hover-trigger hover:-translate-y-1"
                aria-label="GitHub Profile"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://linkedin.com/in/kattamuri-pradeep/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl glass-panel border-white/5 hover:border-purple-accent/30 text-gray-400 hover:text-purple-accent transition-all cursor-none hover-trigger hover:-translate-y-1"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/pradeep_kattamuri/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl glass-panel border-white/5 hover:border-purple-accent/30 text-gray-400 hover:text-purple-accent transition-all cursor-none hover-trigger hover:-translate-y-1"
                aria-label="Instagram Profile"
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 relative">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-dark/50 border ${errors.name ? "border-red-500" : "border-white/10 focus:border-cyan-accent"
                      } text-white focus:outline-none transition-colors duration-300 font-sans text-sm cursor-none`}
                    placeholder="Enter name"
                  />
                  {errors.name && <p className="text-red-500 text-xs font-medium font-sans">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-dark/50 border ${errors.email ? "border-red-500" : "border-white/10 focus:border-cyan-accent"
                      } text-white focus:outline-none transition-colors duration-300 font-sans text-sm cursor-none`}
                    placeholder="name@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs font-medium font-sans">{errors.email}</p>}
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-dark/50 border ${errors.subject ? "border-red-500" : "border-white/10 focus:border-cyan-accent"
                      } text-white focus:outline-none transition-colors duration-300 font-sans text-sm cursor-none`}
                    placeholder="Inquiry Topic"
                  />
                  {errors.subject && <p className="text-red-500 text-xs font-medium font-sans">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-dark/50 border ${errors.message ? "border-red-500" : "border-white/10 focus:border-cyan-accent"
                      } text-white focus:outline-none transition-colors duration-300 font-sans text-sm cursor-none resize-none`}
                    placeholder="Write details..."
                  />
                  {errors.message && <p className="text-red-500 text-xs font-medium font-sans">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-3.5 rounded-xl font-display font-semibold transition-all duration-300 flex items-center justify-center space-x-2 text-white bg-gradient-to-r from-cyan-accent to-purple-accent hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] disabled:opacity-50 cursor-none hover-trigger focus:outline-none"
                >
                  <FaPaperPlane size={14} />
                  <span>{status === "sending" ? "Sending Message..." : "Send Message"}</span>
                </button>
              </form>

              {/* Status Notifications Overlay */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-dark/95 flex flex-col items-center justify-center p-6 text-center rounded-3xl z-20"
                  >
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="text-cyan-accent mb-4"
                    >
                      <FaCheckCircle size={50} />
                    </motion.div>
                    <h3 className="text-xl font-display font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400 font-sans text-sm max-w-xs mb-6">
                      Thank you! Your message has been sent successfully. I will get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus(null)}
                      className="px-6 py-2 rounded-xl font-display font-semibold bg-white/5 border border-white/10 hover:border-cyan-accent/30 text-white cursor-none hover-trigger focus:outline-none"
                    >
                      Close Notification
                    </button>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-dark/95 flex flex-col items-center justify-center p-6 text-center rounded-3xl z-20"
                  >
                    <FaExclamationCircle className="text-red-500 mb-4" size={50} />
                    <h3 className="text-xl font-display font-bold text-white mb-2">Delivery Failure</h3>
                    <p className="text-gray-400 font-sans text-sm max-w-xs mb-6">
                      Something went wrong with the transmission. Please try again.
                    </p>
                    <button
                      onClick={() => setStatus(null)}
                      className="px-6 py-2 rounded-xl font-display font-semibold bg-white/5 border border-white/10 hover:border-red-500/30 text-white cursor-none hover-trigger focus:outline-none"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
