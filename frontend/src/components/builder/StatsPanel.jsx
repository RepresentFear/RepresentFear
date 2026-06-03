import { motion } from "framer-motion";
import { computeStats, fmt } from "@/lib/stats";

export const StatsPanel = ({ rows, yKey }) => {
    const stats = yKey ? computeStats(rows, yKey) : null;
    if (!stats) return null;

    const items = [
        { k: "total", v: stats.total, label: "Total" },
        { k: "avg", v: stats.avg, label: "Avg" },
        { k: "min", v: stats.min, label: "Min" },
        { k: "max", v: stats.max, label: "Max" },
        { k: "median", v: stats.median, label: "Median" },
    ];

    return (
        <div
            data-testid="stats-panel"
            className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2"
        >
            {items.map((s, i) => (
                <motion.div
                    key={s.k + yKey}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.45,
                        delay: i * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    data-testid={`stat-${s.k}`}
                    className="bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-xl px-3 py-2 brut-shadow-sm"
                >
                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#4a4a4a]">
                        {s.label}
                    </div>
                    <div className="font-display font-black text-xl leading-none mt-1">
                        {fmt(s.v)}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default StatsPanel;
