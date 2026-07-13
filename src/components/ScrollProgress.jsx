import React, { useState, useEffect } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (height > 0) {
        const scrolled = (window.scrollY / height) * 100;
        setProgress(scrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] z-[50] pointer-events-none bg-white/5">
      <div
        className="h-full bg-gradient-to-r from-cyan-accent to-purple-accent transition-all duration-75 ease-out shadow-[0_0_8px_#06b6d4,0_0_12px_#8b5cf6]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
