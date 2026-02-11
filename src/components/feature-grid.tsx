"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Zap,
    Shield,
    Cpu,
    Globe,
    BarChart3,
    Layers,
    Clock,
    Puzzle
} from "lucide-react";

const features = [
    {
        icon: <Cpu className="w-6 h-6" />,
        title: "Quantum Processing",
        description: "Harness the power of neural engines that process data at sub-millisecond speeds.",
        color: "text-blue-500",
    },
    {
        icon: <Shield className="w-6 h-6" />,
        title: "Military-Grade Security",
        description: "End-to-end encrypted intelligence layers ensuring your most sensitive data stays private.",
        color: "text-emerald-500",
    },
    {
        icon: <Globe className="w-6 h-6" />,
        title: "Global Distribution",
        description: "Deploy and scale your AI models across 50+ edge locations for zero-latency responses.",
        color: "text-amber-500",
    },
    {
        icon: <Zap className="w-6 h-6" />,
        title: "Instant Integration",
        description: "Connect to your existing tech stack with our plug-and-play SDKs and RESTful APIs.",
        color: "text-rose-500",
    },
    {
        icon: <BarChart3 className="w-6 h-6" />,
        title: "Predictive Analytics",
        description: "Identify trends before they happen with advanced time-series forecasting models.",
        color: "text-purple-500",
    },
    {
        icon: <Layers className="w-6 h-6" />,
        title: "Modular Logic",
        description: "Build custom AI workflows with our drag-and-drop orchestration interface.",
        color: "text-indigo-500",
    },
];

export function FeatureGrid() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <section id="features" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6"
                    >
                        Engineered for the <span className="text-primary italic">Absolute Best</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-foreground/50 max-w-2xl mx-auto"
                    >
                        Hema AI provides the ultimate infrastructure for modern intelligence,
                        combining raw power with sophisticated simplicity.
                    </motion.p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            variants={item}
                            className="group relative p-8 rounded-3xl glass border-white/5 hover:border-primary/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                            <div className={`w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center ${feature.color} mb-6 transition-transform group-hover:scale-110 duration-300`}>
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-foreground/50 font-medium leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
