"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

const GlitchLoader = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      delay: 0.1,
      onComplete: () => setVisible(false)
    });

    tl.fromTo(
      ".glitch-loader",
      { opacity: 1, scale: 1.02 },
      { opacity: 0, scale: 1, duration: 0.65, ease: "power3.inOut" }
    );
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="glitch-loader text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-white/60">Booting System</div>
        <div
          className="mt-4 text-4xl font-display font-semibold glitch glow-text"
          data-text="Kritam"
        >
          Kritam
        </div>
        <div className="mt-3 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-full animate-[pulseGrid_1.4s_ease_infinite] bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple" />
        </div>
      </div>
    </div>
  );
};

export default GlitchLoader;


