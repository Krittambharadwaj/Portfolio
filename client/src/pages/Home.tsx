import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <h2 className="mb-4 text-lg font-medium tracking-[0.5em] text-neon-blue uppercase">
          Welcome to the Future
        </h2>
        <h1 
          className="text-6xl font-black tracking-tighter text-transparent md:text-9xl bg-clip-text bg-gradient-to-b from-white to-white/10 glitch-text font-display" 
          data-text="CREATIVE DEV"
        >
          CREATIVE DEV
        </h1>
        <p className="max-w-xl mx-auto mt-6 text-xl text-muted-foreground font-sans">
          Senior Front-end Engineer & Creative Web Developer crafting immersive digital experiences.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="flex flex-col gap-4 mt-12 sm:flex-row"
      >
        <Link href="/projects">
          <Button 
            size="lg" 
            className="px-8 text-lg border-2 rounded-none bg-white/5 backdrop-blur-sm border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-300"
          >
            View Work <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
        <Link href="/contact">
          <Button 
            variant="outline" 
            size="lg" 
            className="px-8 text-lg rounded-none border-white/20 text-white hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            Contact Me <Mail className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-24 bg-gradient-to-b from-neon-blue to-transparent animate-pulse" />
      </motion.div>
    </div>
  );
}
