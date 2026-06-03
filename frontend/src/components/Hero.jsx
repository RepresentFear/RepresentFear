import { motion } from "framer-motion";

const words = ["Charts", "Graphs", "Stories", "Data"];

export const Hero = () => {
    return (
        <section
            data-testid="hero-section"
            className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-5 sm:px-8 max-w-7xl mx-auto"
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 bg-white border-2 border-[#0a0a0a] rounded-full px-4 py-1.5 brut-shadow-sm mb-8 font-mono text-xs"
                data-testid="hero-badge"
            >
                <span className="w-2 h-2 rounded-full bg-[#ccff00] border border-[#0a0a0a]" />
                v1.0 — paste data, get pretty charts.
            </motion.div>

            <h1
                data-testid="hero-title"
                className="font-display font-black text-[14vw] sm:text-[10vw] lg:text-[140px] leading-[0.85] tracking-tighter"
            >
                <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    Make <span className="italic font-light">beautiful</span>
                </motion.span>
                <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                >
                    {words[0].toLowerCase()}{" "}
                    <span
                        className="inline-block bg-[#ccff00] border-2 border-[#0a0a0a] rounded-3xl px-4 -rotate-2 brut-shadow"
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
                    Paste a CSV, drag in your spreadsheet, or just type
                    numbers. Charty turns dull rows into chart art you
                    actually want to share. No accounts, no nonsense.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                        href="#builder"
                        data-testid="hero-cta-primary"
                        className="inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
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
                        className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
                    >
                        See examples
                    </a>
                </div>
            </motion.div>

            {/* floating chart preview chips */}
            <motion.div
                initial={{ opacity: 0, rotate: 4, y: 30 }}
                animate={{ opacity: 1, rotate: 6, y: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="hidden lg:block absolute right-12 top-44 bg-white border-2 border-[#0a0a0a] rounded-3xl p-5 brut-shadow-lg w-72"
                data-testid="hero-floating-card"
            >
                <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest">
                        Revenue Q3
                    </span>
                    <span className="font-display font-black text-xl text-[#0a0a0a]">
                        +42%
                    </span>
                </div>
                <svg viewBox="0 0 200 80" className="w-full h-20">
                    <polyline
                        points="0,70 30,55 60,60 90,40 120,45 150,20 180,25 200,8"
                        fill="none"
                        stroke="#7000ff"
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                    />
                    <polyline
                        points="0,70 30,55 60,60 90,40 120,45 150,20 180,25 200,8 200,80 0,80"
                        fill="#ccff00"
                        opacity="0.35"
                    />
                </svg>
                <div className="mt-3 flex justify-between font-mono text-[10px] text-[#4a4a4a]">
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, rotate: -6, y: 30 }}
                animate={{ opacity: 1, rotate: -4, y: 0 }}
                transition={{ duration: 1, delay: 0.9 }}
                className="hidden lg:flex absolute right-72 top-[420px] bg-[#ccff00] border-2 border-[#0a0a0a] rounded-3xl p-5 brut-shadow-lg w-56 flex-col gap-2"
                data-testid="hero-floating-bars"
            >
                <span className="font-mono text-[10px] uppercase tracking-widest">
                    Signups
                </span>
                <div className="flex items-end gap-2 h-20">
                    <div
                        className="flex-1 bg-[#0a0a0a] rounded-t-md"
                        style={{ height: "40%" }}
                    />
                    <div
                        className="flex-1 bg-[#0a0a0a] rounded-t-md"
                        style={{ height: "70%" }}
                    />
                    <div
                        className="flex-1 bg-[#0a0a0a] rounded-t-md"
                        style={{ height: "55%" }}
                    />
                    <div
                        className="flex-1 bg-[#0a0a0a] rounded-t-md"
                        style={{ height: "92%" }}
                    />
                    <div
                        className="flex-1 bg-[#0a0a0a] rounded-t-md"
                        style={{ height: "78%" }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
