"use client";

import { motion } from "framer-motion";
import { Terminal, Cpu, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-500 text-sm font-medium mb-6"
        >
          <Terminal size={14} />
          <span>System Initialized: Sufyan Memon v2.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8"
        >
          Architecting the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600 glow-emerald">
            Agentic Future
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
        >
          Elite Full-Stack & AI Engineer specializing in multi-agent swarms, 
          RAG architectures, and production-scale AI systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Analytics Swarm <Cpu size={18} />
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-emerald-400 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-400 font-semibold rounded-lg transition-all duration-300 flex items-center gap-2"
          >
            Initialize Connection <Zap size={18} />
          </a>
        </motion.div>
      </div>

      {/* Matrix-like decorative elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block opacity-20 font-mono text-emerald-500 text-[10px]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i}>0101_AGENT_READY_SYSTEM_0{i}</div>
        ))}
      </div>
    </section>
  );
}
