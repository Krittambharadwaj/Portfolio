import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center py-4 transition-all duration-300 ${
        scrolled ? "py-2 bg-black/50 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 px-6">
        {links.map((link) => {
          const isActive = location === link.href;
          return (
            <Link 
              key={link.href} 
              href={link.href} 
              className="relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-colors hover:text-white group cursor-pointer block"
            >
              <span className={`relative z-10 ${isActive ? "text-neon-purple text-glow" : "text-gray-400"}`}>
                {link.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="navbar-active"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-neon-purple group-hover:w-1/2 group-hover:-translate-x-1/2 transition-all duration-300" />
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
