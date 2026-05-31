"use client";

import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 z-50 origin-left"
        style={{ scaleX }}
      />

      <Hero />
      <TechStack />
      <Projects />
      <Contact />

      <footer className="py-12 bg-[#050505] border-t border-slate-900 text-center">
        <p className="text-slate-500 text-sm font-mono">
          &copy; {new Date().getFullYear()} SUFYAN_MEMON // ALL_RIGHTS_RESERVED
        </p>
      </footer>
    </main>
  );
}
