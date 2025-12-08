import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "Neon Nexus",
    category: "WebGL Experience",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    tech: ["Three.js", "React", "GLSL"],
    description: "An immersive 3D interactive art gallery featuring procedural generation and audio-reactive visuals."
  },
  {
    id: 2,
    title: "Cyber Commerce",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2064&auto=format&fit=crop",
    tech: ["Next.js", "Stripe", "Tailwind"],
    description: "A futuristic shopping experience with seamless transitions and crypto payment integration."
  },
  {
    id: 3,
    title: "Data Core",
    category: "Dashboard",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    tech: ["D3.js", "TypeScript", "Socket.io"],
    description: "Real-time data visualization platform for monitoring large-scale server networks."
  },
  {
    id: 4,
    title: "Void Chat",
    category: "Social",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
    tech: ["WebRTC", "Firebase", "PWA"],
    description: "Encrypted anonymous messaging app with self-destructing messages and dark mode UI."
  }
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = projects.find(p => p.id === selectedId);

  return (
    <div className="container max-w-7xl pt-32 pb-20 mx-auto px-6">
       <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-purple-500 mb-4">
          SELECTED WORKS
        </h1>
        <div className="h-1 w-32 bg-neon-pink" />
      </motion.div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layoutId={`card-container-${project.id}`}
            onClick={() => setSelectedId(project.id)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group relative cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-xl aspect-video border border-white/10 bg-black/50">
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
               <img 
                 src={project.image} 
                 alt={project.title} 
                 className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
               />
               <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                 <span className="text-neon-pink text-xs font-mono uppercase tracking-widest mb-2 block">
                   {project.category}
                 </span>
                 <h3 className="text-3xl font-display text-white group-hover:text-neon-pink transition-colors">
                   {project.title}
                 </h3>
                 <div className="flex gap-2 mt-3">
                   {project.tech.map(t => (
                     <span key={t} className="text-xs text-gray-400 border border-white/10 px-2 py-1 rounded bg-black/50">
                       {t}
                     </span>
                   ))}
                 </div>
               </div>
            </div>
            {/* Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-pink to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-30 transition duration-500 -z-10" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              layoutId={`card-container-${selectedId}`}
              className="relative w-full max-w-4xl bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-64 md:h-96">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="object-cover w-full h-full" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-4 right-4 text-white hover:bg-black/50 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedId(null);
                  }}
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>
              
              <div className="p-8 md:p-12 bg-card">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h2 className="text-4xl font-display font-bold text-white mb-2">{selectedProject.title}</h2>
                    <span className="text-neon-pink font-mono">{selectedProject.category}</span>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="gap-2 border-white/20 hover:bg-white hover:text-black">
                      <Github className="w-4 h-4" /> Code
                    </Button>
                    <Button className="gap-2 bg-neon-pink hover:bg-neon-pink/80 text-white">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </Button>
                  </div>
                </div>
                
                <p className="text-lg text-gray-300 leading-relaxed mb-8">
                  {selectedProject.description}
                </p>
                
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map(t => (
                      <span key={t} className="px-4 py-2 text-sm font-medium border border-white/10 rounded-md bg-white/5 text-gray-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
