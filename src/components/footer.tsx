"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: "Product",
            links: ["Features", "Solutions", "Pricing", "Tutorials"]
        },
        {
            title: "Company",
            links: ["About Us", "Careers", "News", "Contact"]
        },
        {
            title: "Legal",
            links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"]
        }
    ];

    return (
        <footer className="pt-24 pb-12 px-6 border-t border-white/5 relative bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 group mb-6">
                            <div className="p-2 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                                <Cpu className="w-6 h-6 text-primary" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">Hema<span className="text-primary italic">AI</span></span>
                        </Link>
                        <p className="text-foreground/50 text-base font-medium max-w-sm mb-8">
                            The world's most advanced AI orchestration platform.
                            Built for teams who demand performance and privacy.
                        </p>
                        <div className="flex items-center gap-4">
                            {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                                <button key={i} className="p-3 rounded-xl glass border-white/5 hover:border-primary/20 transition-all text-foreground/50 hover:text-primary">
                                    <Icon className="w-5 h-5" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {footerLinks.map((column, idx) => (
                        <div key={idx}>
                            <h4 className="text-white font-bold mb-6">{column.title}</h4>
                            <ul className="space-y-4">
                                {column.links.map((link, lIdx) => (
                                    <li key={lIdx}>
                                        <Link href="#" className="text-foreground/50 hover:text-primary font-medium transition-colors text-sm">
                                            {link}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-foreground/30 text-xs font-medium">
                        © {currentYear} Hema AI Technologies Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        <Link href="#" className="text-foreground/30 hover:text-white text-xs font-medium transition-colors">
                            Status System
                        </Link>
                        <Link href="#" className="text-foreground/30 hover:text-white text-xs font-medium transition-colors">
                            Trust Center
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
