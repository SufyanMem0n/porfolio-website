"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 italic">Initialize Protocol</h2>
            <p className="text-slate-400">Available for elite AI engineering roles and high-impact partnerships.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-slate-900">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <MessageSquare className="text-emerald-500" /> Connection Matrix
                </h3>
                <div className="space-y-6">
                  <a href="mailto:sufyan@example.com" className="flex items-center gap-4 group">
                    <div className="p-3 rounded-xl bg-slate-900 group-hover:bg-emerald-500/10 transition-colors">
                      <Mail className="text-slate-400 group-hover:text-emerald-500" size={20} />
                    </div>
                    <span className="text-slate-300 group-hover:text-white transition-colors">sufyan.memon@engineer.ai</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 group">
                    <div className="p-3 rounded-xl bg-slate-900 group-hover:bg-emerald-500/10 transition-colors">
                      <Github className="text-slate-400 group-hover:text-emerald-500" size={20} />
                    </div>
                    <span className="text-slate-300 group-hover:text-white transition-colors">github.com/sufyan-memon</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 group">
                    <div className="p-3 rounded-xl bg-slate-900 group-hover:bg-emerald-500/10 transition-colors">
                      <Linkedin className="text-slate-400 group-hover:text-emerald-500" size={20} />
                    </div>
                    <span className="text-slate-300 group-hover:text-white transition-colors">linkedin.com/in/sufyan-memon</span>
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 p-8 rounded-3xl bg-[#0a0a0a] border border-slate-900"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Identity</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Secure Channel</label>
                <input 
                  type="email" 
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-slate-500 font-bold ml-1">Payload</label>
                <textarea 
                  rows={4}
                  placeholder="Describe the mission..."
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:border-emerald-500/50 text-white transition-colors resize-none"
                />
              </div>
              <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 group">
                Execute Send <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
