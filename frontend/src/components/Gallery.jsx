import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ChartRenderer } from "@/components/ChartRenderer";
import { BUILT_IN_PALETTES } from "@/lib/palettes";

const GALLERY = [
    {
        id: "g1",
        title: "Coffee shops by city",
        sub: "bar · neon",
        type: "bar",
        palette: "neon",
        xKey: "city",
        yKeys: ["count"],
        grid: true,
        legend: false,
        rows: [
            { city: "NYC", count: 38 },
            { city: "Tokyo", count: 64 },
            { city: "Paris", count: 27 },
            { city: "Lagos", count: 19 },
            { city: "Lima", count: 31 },
            { city: "Berlin", count: 42 },
        ],
        bg: "bg-[#ccff00]",
    },
    {
        id: "g2",
        title: "Mood across the week",
        sub: "line · sunset",
        type: "line",
        palette: "sunset",
        xKey: "day",
        yKeys: ["energy", "focus"],
        grid: true,
        legend: true,
        rows: [
            { day: "Mon", energy: 6, focus: 4 },
            { day: "Tue", energy: 7, focus: 6 },
            { day: "Wed", energy: 5, focus: 7 },
            { day: "Thu", energy: 8, focus: 8 },
            { day: "Fri", energy: 9, focus: 7 },
            { day: "Sat", energy: 4, focus: 3 },
            { day: "Sun", energy: 5, focus: 4 },
        ],
        bg: "bg-[#ffb8a8]",
    },
    {
        id: "g3",
        title: "Where my time went",
        sub: "donut · pastel",
        type: "donut",
        palette: "pastel",
        xKey: "activity",
        yKeys: ["hours"],
        grid: false,
        legend: true,
        rows: [
            { activity: "Work", hours: 38 },
            { activity: "Sleep", hours: 56 },
            { activity: "Play", hours: 22 },
            { activity: "Read", hours: 14 },
            { activity: "Move", hours: 8 },
        ],
        bg: "bg-[#b28dff]",
    },
    {
        id: "g4",
        title: "Revenue, 9 months in",
        sub: "area · neon",
        type: "area",
        palette: "neon",
        xKey: "month",
        yKeys: ["revenue"],
        grid: true,
        legend: false,
        rows: [
            { month: "Jan", revenue: 12 },
            { month: "Feb", revenue: 18 },
            { month: "Mar", revenue: 22 },
            { month: "Apr", revenue: 31 },
            { month: "May", revenue: 28 },
            { month: "Jun", revenue: 44 },
            { month: "Jul", revenue: 58 },
            { month: "Aug", revenue: 72 },
            { month: "Sep", revenue: 88 },
        ],
        bg: "bg-[#a8d0ff]",
    },
    {
        id: "g5",
        title: "Skills check-in",
        sub: "radar · sunset",
        type: "radar",
        palette: "sunset",
        xKey: "skill",
        yKeys: ["score"],
        grid: false,
        legend: false,
        rows: [
            { skill: "Code", score: 78 },
            { skill: "Design", score: 62 },
            { skill: "Write", score: 84 },
            { skill: "Speak", score: 55 },
            { skill: "Ship", score: 71 },
        ],
        bg: "bg-[#fdfcf7]",
    },
    {
        id: "g6",
        title: "Sleep vs. caffeine",
        sub: "scatter · mono",
        type: "scatter",
        palette: "mono",
        xKey: "coffee",
        yKeys: ["sleep"],
        grid: true,
        legend: false,
        rows: [
            { coffee: 1, sleep: 8 },
            { coffee: 2, sleep: 7.5 },
            { coffee: 3, sleep: 7 },
            { coffee: 4, sleep: 5.5 },
            { coffee: 5, sleep: 5 },
            { coffee: 6, sleep: 4 },
            { coffee: 2, sleep: 6.5 },
            { coffee: 3, sleep: 6 },
        ],
        bg: "bg-[#ccff00]",
    },
];

function rowsToCsv(rows) {
    if (!rows.length) return "";
    const headers = Object.keys(rows[0]);
    const lines = [headers.join(",")];
    for (const r of rows) lines.push(headers.map((h) => r[h]).join(","));
    return lines.join("\n");
}

export const Gallery = ({ onLoad }) => {
    const [hovered, setHovered] = useState(null);

    const loadChart = (g) => {
        const payload = {
            title: g.title,
            csv: rowsToCsv(g.rows),
            type: g.type,
            palette: g.palette,
            paletteColors: BUILT_IN_PALETTES[g.palette] || BUILT_IN_PALETTES.neon,
            xKey: g.xKey,
            yKeys: g.yKeys,
            grid: g.grid,
            legend: g.legend,
            stacked: false,
            customColors: {},
        };
        onLoad?.(payload);
        toast.success(`Loaded "${g.title}" into the builder`);
        setTimeout(() => {
            document
                .getElementById("builder")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
    };

    return (
        <section
            id="gallery"
            data-testid="gallery-section"
            className="relative px-5 sm:px-8 max-w-7xl mx-auto py-20 scroll-mt-20"
        >
            <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
                <div>
                    <span className="inline-block bg-white border-2 border-[#0a0a0a] rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest brut-shadow-sm">
                        the gallery
                    </span>
                    <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter mt-4">
                        Stolen ideas <br />
                        <span className="italic font-light">
                            you're welcome to use.
                        </span>
                    </h2>
                </div>
                <p className="font-body text-base text-[#2a2a2a] max-w-sm">
                    Six little charts to nudge your imagination. Tap any one
                    to drop it straight into the builder.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GALLERY.map((g, i) => (
                    <motion.button
                        key={g.id}
                        data-testid={`gallery-card-${g.id}`}
                        onClick={() => loadChart(g)}
                        onMouseEnter={() => setHovered(g.id)}
                        onMouseLeave={() => setHovered(null)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.6,
                            delay: i * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ y: -6, rotate: i % 2 === 0 ? -1 : 1 }}
                        className={`${g.bg} text-left border-2 border-[#0a0a0a] rounded-3xl brut-shadow overflow-hidden flex flex-col group cursor-pointer`}
                    >
                        <div className="bg-[#fdfcf7] border-b-2 border-[#0a0a0a] h-56 p-4 text-[#0a0a0a] relative overflow-hidden">
                            <ChartRenderer
                                config={{
                                    type: g.type,
                                    palette: g.palette,
                                    xKey: g.xKey,
                                    yKeys: g.yKeys,
                                    grid: g.grid,
                                    legend: g.legend,
                                }}
                                rows={g.rows}
                                headers={Object.keys(g.rows[0])}
                                animate={hovered === g.id}
                            />
                        </div>
                        <div className="p-5 flex items-center justify-between">
                            <div>
                                <h3 className="font-display font-black text-xl leading-none">
                                    {g.title}
                                </h3>
                                <p className="font-mono text-[10px] uppercase tracking-widest mt-1.5 text-[#0a0a0a]">
                                    {g.sub}
                                </p>
                            </div>
                            <span className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-[#fdfcf7] flex items-center justify-center brut-shadow-sm group-hover:bg-[#0a0a0a] group-hover:text-[#fdfcf7] transition-colors">
                                <svg
                                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <path d="M7 17 L17 7 M9 7 h8 v8" />
                                </svg>
                            </span>
                        </div>
                    </motion.button>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
