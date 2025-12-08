import { motion } from "framer-motion";
import { 
  Code2, 
  Database, 
  Wrench, 
  Cpu, 
  Globe, 
  Layers 
} from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: <Globe className="w-8 h-8" />,
    color: "text-neon-blue",
    border: "border-neon-blue",
    bg: "bg-neon-blue/10",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "GSAP"]
  },
  {
    category: "Backend",
    icon: <Database className="w-8 h-8" />,
    color: "text-neon-purple",
    border: "border-neon-purple",
    bg: "bg-neon-purple/10",
    items: ["Node.js", "PostgreSQL", "GraphQL", "Python", "Redis", "Docker"]
  },
  {
    category: "Tools & Design",
    icon: <Layers className="w-8 h-8" />,
    color: "text-neon-pink",
    border: "border-neon-pink",
    bg: "bg-neon-pink/10",
    items: ["Figma", "Blender", "Git", "Jest", "Vite", "Webpack"]
  }
];

export default function Skills() {
  return (
    <div className="container max-w-6xl pt-32 pb-20 mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl md:text-7xl font-bold font-display text-white mb-6">
          TECH ARSENAL
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A curated collection of tools and technologies I use to build the future.
        </p>
      </motion.div>

      <div className="grid gap-8 md:grid-cols-3">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.category}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className={`relative p-8 overflow-hidden border border-white/10 rounded-2xl bg-black/40 backdrop-blur-xl group hover:border-opacity-50 transition-all duration-500 ${skill.border}`}
          >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${skill.bg}`} />
            
            <div className={`mb-6 p-4 rounded-full inline-block bg-white/5 ${skill.color}`}>
              {skill.icon}
            </div>
            
            <h3 className={`text-2xl font-bold mb-6 font-display ${skill.color} text-glow`}>
              {skill.category}
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {skill.items.map((item) => (
                <span 
                  key={item}
                  className="px-3 py-1 text-sm font-mono border border-white/10 rounded-full text-gray-300 bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-32 text-center"
      >
        <div className="inline-flex items-center gap-4 px-6 py-3 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
          <Cpu className="w-5 h-5 text-neon-green animate-pulse" />
          <span className="font-mono text-sm text-gray-400">Always learning new technologies...</span>
        </div>
      </motion.div>
    </div>
  );
}
