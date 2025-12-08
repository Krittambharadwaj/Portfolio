import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import Scene from "@/components/canvas/Scene";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Skills from "@/pages/Skills";
import Projects from "@/pages/Projects";
import Experience from "@/pages/Experience";
import Contact from "@/pages/Contact";
import CustomCursor from "@/components/ui/CustomCursor";
import { Suspense } from "react";

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="relative z-10 w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/">
          <PageWrapper>
            <Home />
          </PageWrapper>
        </Route>
        <Route path="/about">
          <PageWrapper>
            <About />
          </PageWrapper>
        </Route>
        <Route path="/skills">
          <PageWrapper>
            <Skills />
          </PageWrapper>
        </Route>
        <Route path="/projects">
          <PageWrapper>
            <Projects />
          </PageWrapper>
        </Route>
        <Route path="/experience">
          <PageWrapper>
            <Experience />
          </PageWrapper>
        </Route>
        <Route path="/contact">
          <PageWrapper>
            <Contact />
          </PageWrapper>
        </Route>
        <Route>
          <PageWrapper>
             <NotFound />
          </PageWrapper>
        </Route>
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="relative min-h-screen text-foreground bg-background overflow-hidden selection:bg-neon-purple selection:text-white bg-grain">
          <CustomCursor />
          
          <Suspense fallback={<div className="fixed inset-0 bg-black z-0" />}>
             <Scene />
          </Suspense>
          
          <Navbar />
          
          <main className="relative">
             <Router />
          </main>
          
          <Toaster />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
