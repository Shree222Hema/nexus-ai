"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Server, Cloud, Database } from "lucide-react";

export function SolutionsSection() {
    const solutions = [
        {
            title: "Enterprise Infrastructure",
            subtitle: "Scale without compromise",
            description: "Our distributed architecture ensures that your AI workloads are handled with maximum efficiency and zero downtime.",
            icon: <Server className="w-8 h-8 text-primary" />,
            points: [
                "Distributed GPU clusters",
                "Real-time resource balancing",
                "Auto-healing node architecture",
                "Predictive maintenance"
            ]
        },
        {
            title: "Hybrid Cloud Integration",
            subtitle: "Seamless synergy",
            description: "Connect your on-premise data with our cloud-native AI engines for a truly unified intelligence experience.",
            icon: <Cloud className="w-8 h-8 text-primary" />,
            points: [
                "Multi-cloud support",
                "Low-latency data pipelines",
                "Secure VPC peering",
                "Edge computing support"
            ]
        }
    ];

    return (
        <section id="solutions" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {solutions.map((sol, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            className="glass p-10 md:p-12 rounded-[2.5rem] border-white/5 relative group"
                        >
                            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                {sol.icon}
                            </div>

                            <div className="mb-8">
                                <div className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4">
                                    {sol.subtitle}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black text-white mb-6">
                                    {sol.title}
                                </h3>
                                <p className="text-lg text-foreground/50 font-medium">
                                    {sol.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                                {sol.points.map((point, pIdx) => (
                                    <div key={pIdx} className="flex items-center gap-3 text-foreground/70 font-semibold text-sm">
                                        <CheckCircle2 className="w-5 h-5 text-primary" />
                                        {point}
                                    </div>
                                ))}
                            </div>

                            <button className="flex items-center gap-2 text-white font-bold text-sm group-hover:gap-4 transition-all">
                                Explore Solution
                                <ArrowRight className="w-4 h-4 text-primary" />
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* Call to Action Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 p-12 rounded-[3rem] bg-primary relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 group"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_100%,_white,transparent)] opacity-20" />

                    <div className="relative z-10 text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mb-4">
                            Ready to redefine your <br className="hidden md:block" /> intelligence?
                        </h2>
                        <p className="text-primary-foreground/80 font-bold text-lg">
                            Join 500+ enterprises building the future on Hema AI.
                        </p>
                    </div>

                    <button className="relative z-10 px-10 py-5 rounded-2xl bg-white text-primary font-black text-lg hover:scale-105 transition-all shadow-2xl">
                        Get Started Now
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
