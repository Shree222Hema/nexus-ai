"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Brain, Shield, Zap } from "lucide-react";

export function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Decorative Orbs */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] animate-pulse delay-1000" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10 max-w-4xl"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-float">
                    <Sparkles className="w-3 h-3" />
                    The future has arrived
                </div>

                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                    Cognitive <span className="text-primary italic inline-block text-glow">Intelligence</span> <br />
                    Beyond Boundaries
                </h1>

                <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-12 font-medium">
                    Hema AI integrates high-performance neural networks with seamless automation to redefine how teams interact with data and intelligence.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(var(--color-primary),0.4)] flex items-center justify-center gap-3 group">
                        Start Your Evolution
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <button className="w-full sm:w-auto px-10 py-5 rounded-2xl glass border-white/10 text-white font-bold text-lg hover:bg-white/5 transition-all flex items-center justify-center gap-3">
                        Watch Demo
                        <Zap className="w-5 h-5 text-primary" />
                    </button>
                </div>
            </motion.div>

            {/* Stats/Floating Icons Grid */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full px-6"
            >
                {[
                    { icon: <Brain />, title: "Neural Sync", desc: "Native AI integration" },
                    { icon: <Shield />, title: "Quantum Secure", desc: "Next-gen encryption" },
                    { icon: <Zap />, title: "Instant Scale", desc: "No-latency architecture" }
                ].map((item, i) => (
                    <div key={i} className="glass p-8 rounded-3xl border-white/10 group hover:border-primary/30 transition-all hover:-translate-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:bg-primary/20 transition-colors">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-foreground/50 text-sm font-medium">{item.desc}</p>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
