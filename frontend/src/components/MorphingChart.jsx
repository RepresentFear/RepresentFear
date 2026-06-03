import { useEffect, useState } from "react";
import { ChartRenderer } from "@/components/ChartRenderer";

const DATA = [
    { name: "Jan", value: 30, alt: 12 },
    { name: "Feb", value: 45, alt: 24 },
    { name: "Mar", value: 38, alt: 30 },
    { name: "Apr", value: 65, alt: 42 },
    { name: "May", value: 52, alt: 50 },
    { name: "Jun", value: 80, alt: 62 },
    { name: "Jul", value: 95, alt: 71 },
];

const SEQUENCE = [
    { type: "bar", palette: "neon", label: "BAR" },
    { type: "line", palette: "sunset", label: "LINE" },
    { type: "area", palette: "neon", label: "AREA" },
    { type: "donut", palette: "pastel", label: "DONUT" },
    { type: "radar", palette: "sunset", label: "RADAR" },
    { type: "scatter", palette: "mono", label: "SCATTER" },
];

export const MorphingChart = () => {
    const [idx, setIdx] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setIdx((i) => (i + 1) % SEQUENCE.length), 2400);
        return () => clearInterval(t);
    }, []);

    const cur = SEQUENCE[idx];

    return (
        <div
            data-testid="hero-morphing-chart"
            className="relative bg-white border-2 border-[#0a0a0a] rounded-3xl p-5 brut-shadow-lg w-full h-full overflow-hidden"
        >
            <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                    live demo
                </span>
                <div className="flex items-center gap-1">
                    {SEQUENCE.map((s, i) => (
                        <button
                            key={s.type}
                            onClick={() => setIdx(i)}
                            data-testid={`morph-dot-${s.type}`}
                            aria-label={`Show ${s.type}`}
                            className={`w-2 h-2 rounded-full border border-[#0a0a0a] transition-all ${
                                i === idx
                                    ? "bg-[#ccff00] w-6"
                                    : "bg-white hover:bg-[#ccff00]"
                            }`}
                        />
                    ))}
                </div>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
                <span className="font-display font-black text-2xl tracking-tighter">
                    {cur.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                    · {cur.palette}
                </span>
            </div>
            <div
                key={cur.type}
                className="h-[260px] count-up text-[#0a0a0a]"
            >
                <ChartRenderer
                    config={{
                        type: cur.type,
                        palette: cur.palette,
                        xKey: "name",
                        yKeys:
                            cur.type === "pie" || cur.type === "donut"
                                ? ["value"]
                                : ["value", "alt"],
                        grid: true,
                        legend: false,
                    }}
                    rows={DATA}
                    headers={["name", "value", "alt"]}
                />
            </div>
        </div>
    );
};

export default MorphingChart;
