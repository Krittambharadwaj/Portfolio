import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    year: "2023 - Present",
    title: "Senior Creative Developer",
    company: "Future Corp",
    responsibilities: [
      "Leading 3D web experiences and micro-interactions",
      "Optimizing WebGL performance for mobile devices",
      "Mentoring junior developers in animation techniques"
    ]
  },
  {
    year: "2020 - 2023",
    title: "Frontend Engineer",
    company: "Tech Giant",
    responsibilities: [
      "Developed scalable React applications",
      "Implemented a new design system consumed by 10+ teams",
      "Reduced bundle size by 40% through code splitting"
    ]
  },
  {
    year: "2018 - 2020",
    title: "UI/UX Developer",
    company: "Digital Agency",
    responsibilities: [
      "Crafted user interfaces for award-winning campaigns",
      "Bridged the gap between design and engineering teams",
      "Prototyped high-fidelity interactions in Framer"
    ]
  }
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-item", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1
        },
        x: -50,
        opacity: 0,
        stagger: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="container max-w-4xl pt-32 pb-20 mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-20 text-center"
      >
        <h1 className="text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-cyan-400 mb-6">
          PROFESSIONAL JOURNEY
        </h1>
        <div className="w-1 h-20 bg-gradient-to-b from-neon-blue to-transparent mx-auto" />
      </motion.div>

      <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-16">
        {experienceData.map((item, index) => (
          <div key={index} className="exp-item relative pl-8 md:pl-12">
            {/* Glowing Dot */}
            <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-black border-2 border-neon-blue shadow-[0_0_10px_rgba(34,211,238,0.8)] z-10" />
            
            <div className="relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-neon-blue/50 transition-colors group">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <h3 className="text-2xl font-bold text-white group-hover:text-neon-blue transition-colors font-display">
                  {item.title}
                </h3>
                <span className="text-sm font-mono text-neon-blue px-3 py-1 rounded-full border border-neon-blue/30 bg-neon-blue/10">
                  {item.year}
                </span>
              </div>
              
              <div className="flex items-center gap-2 mb-6 text-gray-400">
                <Briefcase className="w-4 h-4" />
                <span className="text-lg font-medium">{item.company}</span>
              </div>
              
              <ul className="space-y-2">
                {item.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neon-blue/50" />
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
