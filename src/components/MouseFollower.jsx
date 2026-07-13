import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MouseFollower() {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      cursor.style.display = "none";
      cursorDot.style.display = "none";
      return;
    }

    const onMouseMove = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: "power2.out"
      });

      gsap.to(cursorDot, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.05,
        ease: "power1.out"
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    const handleMouseOver = (e) => {
      const target = e.target;
      const isHoverable = target.closest("a, button, select, [role='button'], input, textarea, .hover-trigger");
      if (isHoverable) {
        gsap.to(cursor, {
          scale: 2.0,
          borderColor: "#8b5cf6",
          backgroundColor: "rgba(139, 92, 246, 0.1)",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 0.5,
          backgroundColor: "#8b5cf6",
          duration: 0.3
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isHoverable = target.closest("a, button, select, [role='button'], input, textarea, .hover-trigger");
      if (isHoverable) {
        gsap.to(cursor, {
          scale: 1,
          borderColor: "#06b6d4",
          backgroundColor: "transparent",
          duration: 0.3
        });
        gsap.to(cursorDot, {
          scale: 1,
          backgroundColor: "#06b6d4",
          duration: 0.3
        });
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 border border-cyan-accent rounded-full pointer-events-none z-[9999] transition-[border-color,background-color] duration-300 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-cyan-accent rounded-full pointer-events-none z-[9999] shadow-[0_0_8px_#06b6d4]"
      />
    </>
  );
}
