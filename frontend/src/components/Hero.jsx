import { motion } from "framer-motion";
import MorphingChart from "@/components/MorphingChart";

export const Hero = () => {
    return (
        <section
            data-testid="hero-section"
            className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-5 sm:px-8 max-w-7xl mx-auto"
        >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2 bg-white border-2 border-[#0a0a0a] rounded-full px-4 py-1.5 brut-shadow-sm mb-8 font-mono text-xs relative"
                        data-testid="hero-badge"
                    >
                        <span className="relative w-2 h-2 inline-block">
                            <span className="absolute inset-0 rounded-full bg-[#ccff00] border border-[#0a0a0a]" />
                            <span className="absolute inset-0 rounded-full bg-[#ccff00] pulse-ring" />
                        </span>
                        v1.0 — paste data, get pretty charts.
                    </motion.div>

                    <h1
                        data-testid="hero-title"
                        className="font-display font-black text-[14vw] sm:text-[10vw] lg:text-[88px] xl:text-[108px] leading-[0.85] tracking-tighter"
                    >
                        <motion.span
                            className="block"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                        >
                            Make{" "}
                            <span className="italic font-light">
                                beautiful
                            </span>
                        </motion.span>
                        <motion.span
                            className="block"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.25 }}
                        >
                            charts{" "}
                            <span
                                className="inline-block bg-[#ccff00] border-2 border-[#0a0a0a] rounded-3xl px-4 -rotate-2 brut-shadow wiggle"
                                style={{ verticalAlign: "middle" }}
                            >
                                without
                            </span>
                        </motion.span>
                        <motion.span
                            className="block"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            the boring bits.
                        </motion.span>
                    </h1>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                        className="mt-10 max-w-2xl"
                    >
                        <p
                            className="font-body text-lg sm:text-xl text-[#2a2a2a] leading-relaxed"
                            data-testid="hero-subtitle"
                        >
                            Paste a CSV, drag in your spreadsheet, or just
                            type numbers. Charty turns dull rows into chart
                            art you actually want to share. No accounts, no
                            nonsense.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <a
                                href="#builder"
                                data-testid="hero-cta-primary"
                                className="magnet inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
                            >
                                Start building
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <path d="M5 12 h14 M13 6 l6 6 -6 6" />
                                </svg>
                            </a>
                            <a
                                href="#gallery"
                                data-testid="hero-cta-secondary"
                                className="magnet inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
                            >
                                See examples
                            </a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30, rotate: 4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="lg:col-span-5 w-full"
                >
                    <MorphingChart />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
