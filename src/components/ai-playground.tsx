"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, RotateCcw, Play, Check, ChevronRight } from "lucide-react";

const DEMO_STEPS = [
    {
        prompt: "Generate a premium dashboard layout for a fintech app.",
        code: `// Hema AI: Generating Fintech Dashboard...
import { Card, Gradient } from "@hema-ui/core";

export const Dashboard = () => (
  <Layout variant="modern">
    <Header title="Wealth Intelligence" />
    <Grid cols={3}>
      <Card title="Net Growth" value="$2.4M" trend="+12%" />
      <Card title="Alpha Ratio" value="0.88" />
      <ActivityFeed engine="neural-v2" />
    </Grid>
  </Layout>
);`,
    },
    {
        prompt: "Analyze user sentiment for the last 24 hours.",
        code: `// Hema AI: Analyzing Sentiment...
const stats = await Hema.intelligence.sentiment({
  timeframe: "24h",
  granularity: "high",
  engines: ["bert-hema", "gpt-4-custom"]
});

console.log("Positive:", stats.scores.pos); // 88.4%
console.log("Trend:", stats.trajectories.rising); // true
`,
    }
];

export function AIPlayground() {
    const [activeStep, setActiveStep] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [copied, setCopied] = useState(false);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const startTyping = (text: string) => {
        setIsTyping(true);
        setDisplayText("");
        let i = 0;

        if (timerRef.current) clearInterval(timerRef.current);

        timerRef.current = setInterval(() => {
            setDisplayText((prev) => prev + text[i]);
            i++;
            if (i >= text.length) {
                if (timerRef.current) clearInterval(timerRef.current);
                setIsTyping(false);
            }
        }, 15);
    };

    useEffect(() => {
        startTyping(DEMO_STEPS[activeStep].code);
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [activeStep]);

    const handleCopy = () => {
        navigator.clipboard.writeText(displayText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-[0.9] tracking-tighter">
                            A Playground for <br />
                            <span className="text-primary italic text-glow">Infinite Logic</span>
                        </h2>
                        <p className="text-lg text-foreground/50 font-medium mb-12 max-w-lg">
                            Experience the fluidity of Hema AI. Watch as our engines build,
                            analyze, and scale your ideas in real-time.
                        </p>

                        <div className="space-y-4">
                            {DEMO_STEPS.map((step, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveStep(idx)}
                                    className={`w-full flex items-center justify-between p-6 rounded-2xl glass transition-all border ${activeStep === idx
                                        ? "border-primary/40 bg-primary/5 translate-x-2"
                                        : "border-white/5 hover:border-white/10"
                                        }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${activeStep === idx ? "bg-primary text-white" : "bg-white/5 text-foreground/30"}`}>
                                            {activeStep === idx ? <Play className="w-4 h-4 fill-current" /> : <ChevronRight className="w-4 h-4" />}
                                        </div>
                                        <span className={`text-sm font-bold ${activeStep === idx ? "text-white" : "text-foreground/50"}`}>
                                            {step.prompt}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Playground Side */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass rounded-[2rem] border-white/10 shadow-[0_0_80px_rgba(var(--color-primary),0.1)] overflow-hidden min-h-[460px] flex flex-col"
                    >
                        {/* Window Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
                            <div className="flex items-center gap-2">
                                <div className="flex gap-1.5 mr-4">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/30" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/30" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
                                </div>
                                <div className="flex items-center gap-2 text-foreground/40 font-bold text-[10px] uppercase tracking-widest">
                                    <Terminal className="w-3 h-3" />
                                    hema-compiler-v4.ts
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handleCopy}
                                    className="p-2 rounded-lg hover:bg-white/10 text-foreground/40 hover:text-white transition-all"
                                >
                                    {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                </button>
                                <button
                                    onClick={() => startTyping(DEMO_STEPS[activeStep].code)}
                                    className="p-2 rounded-lg hover:bg-white/10 text-foreground/40 hover:text-white transition-all"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Code Body */}
                        <div className="flex-1 p-8 font-mono text-sm leading-relaxed overflow-auto">
                            <pre className="text-white whitespace-pre-wrap">
                                {displayText}
                                {isTyping && <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-1" />}
                            </pre>
                        </div>

                        {/* Status Footer */}
                        <div className="px-6 py-3 border-t border-white/5 bg-primary/5 flex items-center justify-between">
                            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-tighter text-primary/60">
                                <span>Latency: {isTyping ? "4ms" : "Completed"}</span>
                                <span>Security: High</span>
                                <span>Region: Edge-Global</span>
                            </div>
                            {isTyping && (
                                <div className="text-[10px] font-black text-primary animate-pulse uppercase tracking-widest">
                                    Processing...
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
