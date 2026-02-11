"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Sparkles } from "lucide-react";

export function ContactSection() {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        company: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formState);
        alert("In a real scenario, this would send an email. Check console for details.");
    };

    return (
        <section id="contact" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col justify-center"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-8 w-fit">
                            <Sparkles className="w-3 h-3" />
                            Get in Touch
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-8 leading-[0.9]">
                            Start Your <span className="text-primary italic text-glow">Intelligence</span> <br />
                            Transformation
                        </h2>

                        <p className="text-lg text-foreground/50 max-w-lg mb-12 font-medium">
                            Ready to see Hema AI in action? Schedule a custom demo or talk to
                            our solutions architecture team today.
                        </p>

                        <div className="space-y-8">
                            {[
                                { icon: <Mail />, label: "Email", value: "hello@hema-ai.com" },
                                { icon: <Phone />, label: "Phone", value: "+1 (555) 902-1000" },
                                { icon: <MapPin />, label: "Global HQ", value: "88 Market St, San Francisco, CA" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-6 group">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold uppercase tracking-widest text-foreground/30 mb-1">{item.label}</div>
                                        <div className="text-white font-bold">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass p-10 md:p-12 rounded-[3rem] border-white/5 relative"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-foreground/40 pl-2">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all font-medium"
                                        placeholder="John Doe"
                                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-foreground/40 pl-2">Email</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all font-medium"
                                        placeholder="john@company.com"
                                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-foreground/40 pl-2">Company</label>
                                <input
                                    type="text"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all font-medium"
                                    placeholder="Global Tech Inc."
                                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-foreground/40 pl-2">Message</label>
                                <textarea
                                    rows={4}
                                    required
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all font-medium resize-none"
                                    placeholder="How can we help you scale?"
                                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-5 rounded-2xl bg-primary text-primary-foreground font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(var(--color-primary),0.3)]"
                            >
                                Send Request
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
