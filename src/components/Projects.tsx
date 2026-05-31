"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Car, FileText, Cpu, Bot } from "lucide-react";

const projects = [
  {
    title: "Physical AI & Humanoid Robotics",
    description: "A comprehensive 13-week industry-focused curriculum for robotics practitioners, covering ROS 2, Gazebo, and NVIDIA Isaac.",
    tech: ["ROS 2", "NVIDIA Isaac", "Vision-Language-Action (VLA)", "Python", "Gazebo"],
    link: "https://physical-ai-humanoid-robotics-textb-beta-liard.vercel.app/",
    icon: <Bot className="text-emerald-500" />,
    stats: { latency: "NVIDIA Isaac", coverage: "13 Weeks" }
  },
  {
    title: "MORENT - Car Rental Hub",
    description: "A high-performance car rental platform with advanced search, filtering, and a seamless booking UX for premium vehicles.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel", "React"],
    link: "https://hackathon-3-gamma-sage.vercel.app/",
    icon: <Car className="text-emerald-500" />,
    stats: { type: "Marketplace", scale: "Production" }
  },
  {
    title: "AI-Powered Resume Architect",
    description: "An interactive, editable resume builder with dynamic field management, skill toggles, and PDF generation capabilities.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Dynamic Forms"],
    link: "https://resume-builder-beta-one-40.vercel.app/",
    icon: <FileText className="text-emerald-500" />,
    stats: { features: "PDF Export", ux: "Interactive" }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Deployed Systems</h2>
            <p className="text-slate-400 max-w-lg">
              Real-world implementations across AI, Robotics, and Full-Stack Engineering.
            </p>
          </div>
          <div className="hidden md:block h-1 w-32 bg-emerald-500 rounded-full mb-2" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col p-8 rounded-3xl bg-[#0a0a0a] border border-slate-900 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
              </div>

              <p className="text-slate-400 mb-8 leading-relaxed text-sm">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-10">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1 text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800 rounded-full">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6 border-t border-slate-900 flex items-center justify-between">
                <div className="flex gap-4">
                  {Object.entries(project.stats).map(([key, val]) => (
                    <div key={key}>
                      <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">{key}</div>
                      <div className="text-emerald-500 font-mono text-[11px]">{val}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
