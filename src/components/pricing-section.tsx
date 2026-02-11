"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Zap, Shield, Sparkles } from "lucide-react";

const tiers = [
    {
        name: "Starter",
        price: "49",
        description: "Perfect for individuals and small teams exploring AI automation.",
        features: [
            "1,000 Neural Queries /mo",
            "Standard Integration Pack",
            "Community Support",
            "Basic Analytics"
        ],
        buttonText: "Begin Journey",
        idealFor: "Individuals",
        highlight: false
    },
    {
        name: "Professional",
        price: "199",
        description: "Unleash the full power of Hema for scaling organizations.",
        features: [
            "Unlimited Neural Queries",
            "All Enterprise Integrations",
            "24/7 Priority Support",
            "Advanced Predictive Suite",
            "Custom Model Training"
        ],
        buttonText: "Scale Now",
        idealFor: "Growing Teams",
        highlight: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "Customized intelligence infrastructure for global operations.",
        features: [
            "Dedicated GPU Clusters",
            "On-Premise Deployment",
            "White-Glove Support",
            "SLA Guarantees",
            "Bespoke Neural Models"
        ],
        buttonText: "Contact Sales",
        idealFor: "Corporations",
        highlight: false
    }
];

export function PricingSection() {
    return (
        <section id="pricing" className="py-24 px-6 relative overflow-hidden">
            {/* Decorative Blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-6"
                    >
                        <Sparkles className="w-3 h-3" />
                        Flexible Infrastructure
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
                        Invest in <span className="text-primary italic">Intelligence</span>
                    </h2>
                    <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-medium">
                        Choose the tier that matches your ambition. All plans include our core
                        quantum processing engine.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tiers.map((tier, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`relative p-10 rounded-[2.5rem] border ${tier.highlight
                                ? "bg-primary text-primary-foreground border-primary shadow-[0_0_50px_rgba(var(--color-primary),0.3)] scale-105"
                                : "glass border-white/5 text-white"
                                } transition-all duration-500`}
                        >
                            {tier.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <div className={`text-xs font-black uppercase tracking-widest mb-2 ${tier.highlight ? "text-primary-foreground/70" : "text-primary"}`}>
                                    {tier.idealFor}
                                </div>
                                <h3 className="text-3xl font-black mb-4">{tier.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-5xl font-black tracking-tighter">
                                        {tier.price !== "Custom" ? `$${tier.price}` : tier.price}
                                    </span>
                                    {tier.price !== "Custom" && (
                                        <span className={`text-sm font-bold ${tier.highlight ? "text-primary-foreground/60" : "text-foreground/40"}`}>
                                            /month
                                        </span>
                                    )}
                                </div>
                                <p className={`text-sm font-medium ${tier.highlight ? "text-primary-foreground/80" : "text-foreground/50"}`}>
                                    {tier.description}
                                </p>
                            </div>

                            <div className="space-y-4 mb-10">
                                {tier.features.map((feature, fIdx) => (
                                    <div key={fIdx} className="flex items-center gap-3">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${tier.highlight ? "bg-white/20" : "bg-primary/10"}`}>
                                            <Check className={`w-3 h-3 ${tier.highlight ? "text-white" : "text-primary"}`} />
                                        </div>
                                        <span className="text-sm font-bold opacity-80">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={`w-full py-4 rounded-xl font-black text-sm transition-all ${tier.highlight
                                ? "bg-white text-primary hover:bg-opacity-90 shadow-xl"
                                : "bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-white"
                                }`}>
                                {tier.buttonText}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
