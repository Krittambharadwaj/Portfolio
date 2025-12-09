"use client";

import { useEffect } from "react";
import barba from "@barba/core";
import { usePathname } from "next/navigation";
import gsap from "gsap";

type Props = {
  children: React.ReactNode;
};

const BarbaProvider = ({ children }: Props) => {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!barba?.initialized) {
      barba.init({
        preventRunning: true,
        transitions: [
          {
            name: "fade",
            async leave({ current }) {
              const container = current.container;
              await gsap.to(container, { opacity: 0, duration: 0.35, ease: "power2.out" });
            },
            enter({ next }) {
              const container = next.container;
              gsap.fromTo(container, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: "power2.out" });
            }
          }
        ]
      });
    }

    // Trigger a simple transition on pathname change
    const timeline = gsap.timeline();
    timeline.fromTo(
      `[data-barba="container"]`,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );

    return () => {
      timeline.kill();
    };
  }, [pathname]);

  return <>{children}</>;
};

export default BarbaProvider;


