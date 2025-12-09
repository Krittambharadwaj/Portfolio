"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const NeonCursor = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      gsap.to(dotRef.current, { x: clientX, y: clientY, duration: 0.12, ease: "power3.out" });
      gsap.to(ringRef.current, { x: clientX, y: clientY, duration: 0.28, ease: "power2.out" });
    };

    const handleDown = () => gsap.to(ringRef.current, { scale: 0.65, duration: 0.18 });
    const handleUp = () => gsap.to(ringRef.current, { scale: 1, duration: 0.2 });

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
};

export default NeonCursor;


