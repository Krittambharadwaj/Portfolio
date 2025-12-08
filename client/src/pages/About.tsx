import { motion } from "framer-motion";
import { GraduationCap, Award, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="container max-w-5xl pt-32 pb-20 mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="grid gap-12 md:grid-cols-2 items-center mb-24"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-neon-purple/20 blur-3xl -z-10 rounded-full group-hover:bg-neon-purple/30 transition-all duration-700" />
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
            alt="Profile" 
            className="rounded-2xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-500 w-full object-cover aspect-[4/5]" 
          />
          <div className="absolute inset-0 border-2 border-neon-purple/50 rounded-2xl translate-x-4 translate-y-4 -z-20" />
        </div>
        
        <div>
          <h1 className="mb-6 text-5xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">
            WHO AM I?
          </h1>
          <div className="space-y-6 text-lg text-muted-foreground font-sans leading-relaxed">
            <p>
              I am a creative developer obsessed with the intersection of design and technology. 
              My mission is to build digital experiences that are not just functional, but emotional and immersive.
            </p>
            <p>
              With a background in both traditional graphic design and computer science, I bridge the gap 
              between the artistic and the technical. I specialize in <span className="text-neon-purple font-bold">WebGL</span>, 
              <span className="text-neon-purple font-bold">React</span>, and creating smooth, buttery animations.
            </p>
            <div className="p-6 mt-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-neon-pink" /> Career Goals
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
                  Push the boundaries of WebGL performance on the web
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
                  Contribute to open-source animation libraries
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-pink" />
                  Create immersive storytelling experiences
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="relative mt-24">
        <h2 className="mb-12 text-3xl font-bold font-display text-white border-b border-white/10 pb-4 inline-block">
          EDUCATION
        </h2>
        
        <div className="grid gap-8 md:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 border border-white/10 rounded-2xl bg-black/40 hover:border-neon-purple/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white font-display">Computer Science</h3>
                <p className="text-neon-purple">BSc (Hons)</p>
              </div>
              <GraduationCap className="w-8 h-8 text-white/50" />
            </div>
            <p className="text-gray-400 mb-2">University of Technology</p>
            <p className="text-sm text-gray-500">2016 - 2020</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 border border-white/10 rounded-2xl bg-black/40 hover:border-neon-purple/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white font-display">Creative Coding</h3>
                <p className="text-neon-purple">Certification</p>
              </div>
              <Award className="w-8 h-8 text-white/50" />
            </div>
            <p className="text-gray-400 mb-2">Design Institute</p>
            <p className="text-sm text-gray-500">2021</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
