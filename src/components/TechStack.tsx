"use client";

import { motion } from "framer-motion";
import { 
  Database, 
  Layers, 
  BrainCircuit, 
  Code2, 
  Globe, 
  Search,
  MessageSquare,
  Bot
} from "lucide-react";

const stack = [
  {
    category: "AI & Agentic Systems",
    icon: <BrainCircuit className="text-emerald-500" />,
    tools: ["OpenAI Agents SDK", "Gemini Client", "Claude Client", "Multi-Agent Swarms", "RAG Architecture"]
  },
  {
    category: "Backend & Databases",
    icon: <Database className="text-emerald-500" />,
    tools: ["Python (FastAPI)", "Node.js", "PostgreSQL", "pgvector", "Redis"]
  },
  {
    category: "Frontend UI/UX",
    icon: <Globe className="text-emerald-500" />,
    tools: ["Next.js (App Router)", "React.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  }
];

export default function TechStack() {
  return (
    <section id="stack" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Elite Toolset</h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stack.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-[#0a0a0a] border border-slate-900 hover:border-emerald-500/30 transition-colors group"
            >
              <div className="mb-6 p-3 w-fit rounded-lg bg-emerald-500/5 border border-emerald-500/10 group-hover:border-emerald-500/40 transition-colors">
                {group.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-6">{group.category}</h3>
              <ul className="space-y-4">
                {group.tools.map((tool, tIdx) => (
                  <li key={tIdx} className="flex items-center gap-3 text-slate-400 group-hover:text-slate-300 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
