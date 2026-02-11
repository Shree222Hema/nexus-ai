"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
    {
        content: "Hema AI has fundamentally transformed how we handle large-scale data processing. Their neural engines are unparalleled.",
        author: "Elena Rodriguez",
        role: "Director of Engineering at Aether Corp",
        avatarColor: "bg-blue-500",
    },
    {
        content: "The most intuitive AI orchestration platform I've ever used. The integration was seamless and the results were immediate.",
        author: "Marcus Chen",
        role: "Lead Architect at Nova Systems",
        avatarColor: "bg-primary",
    },
    {
        content: "Security was our biggest concern, but Hema AI's military-grade encryption gave us the confidence to scale globally.",
        author: "Sarah Jenkins",
        role: "CTO at Sentinel Data",
        avatarColor: "bg-emerald-500",
    }
];

export function TestimonialsSection() {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6">
                        Trusted by <span className="text-primary italic">Visionaries</span>
                    </h2>
                    <p className="text-lg text-foreground/50 max-w-2xl mx-auto font-medium">
                        Hear from the leaders who are building the future with Hema AI.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass p-10 rounded-[2.5rem] border-white/5 relative group hover:border-primary/20 transition-all"
                        >
                            <div className="absolute top-8 right-10 text-primary opacity-20 group-hover:opacity-100 transition-opacity">
                                <Quote className="w-10 h-10" />
                            </div>

                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                                ))}
                            </div>

                            <p className="text-lg text-white font-medium mb-8 leading-relaxed italic">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl ${testimonial.avatarColor} border border-white/10 flex items-center justify-center text-white font-black text-xl`}>
                                    {testimonial.author[0]}
                                </div>
                                <div>
                                    <div className="text-white font-black">{testimonial.author}</div>
                                    <div className="text-foreground/40 text-xs font-bold uppercase tracking-widest">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
