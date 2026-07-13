import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AnimatedBlob() {
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    const b1 = blob1Ref.current;
    const b2 = blob2Ref.current;
    const b3 = blob3Ref.current;
    if (!b1 || !b2 || !b3) return;

    const createAnimation = (el, baseDuration) => {
      gsap.to(el, {
        x: () => (Math.random() - 0.5) * window.innerWidth * 0.4,
        y: () => (Math.random() - 0.5) * window.innerHeight * 0.4,
        duration: baseDuration + Math.random() * 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        onRepeat: () => {
          gsap.to(el, {
            x: () => (Math.random() - 0.5) * window.innerWidth * 0.4,
            y: () => (Math.random() - 0.5) * window.innerHeight * 0.4,
            duration: baseDuration + Math.random() * 5,
            ease: "sine.inOut"
          });
        }
      });
    };

    createAnimation(b1, 15);
    createAnimation(b2, 18);
    createAnimation(b3, 22);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Cyan Blob top-left */}
      <div
        ref={blob1Ref}
        className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] max-w-[500px] rounded-full bg-cyan-accent/10 blur-[130px]"
      />
      {/* Purple Blob bottom-right */}
      <div
        ref={blob2Ref}
        className="absolute bottom-[20%] right-[10%] w-[45vw] h-[45vw] max-w-[600px] rounded-full bg-purple-accent/10 blur-[150px]"
      />
      {/* Small Ambient Purple-Cyan Blob center */}
      <div
        ref={blob3Ref}
        className="absolute top-[50%] left-[45%] w-[25vw] h-[25vw] max-w-[300px] rounded-full bg-cyan-accent/5 shadow-[0_0_100px_rgba(139,92,246,0.1)] blur-[100px]"
      />
    </div>
  );
}
