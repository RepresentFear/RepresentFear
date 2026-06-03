import { useEffect, useMemo, useState } from "react";
import { ChartRenderer } from "@/components/ChartRenderer";
import { parseCSV } from "@/lib/csv";

// Standalone embed view — no chrome, no cursor, just a chart.
// Reads ?d=<base64(encoded(JSON))> from the URL.
export default function Embed() {
    const [config, setConfig] = useState(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const d = params.get("d");
        if (!d) {
            setError(true);
            return;
        }
        try {
            const decoded = JSON.parse(decodeURIComponent(atob(d)));
            setConfig(decoded);
        } catch {
            setError(true);
        }
    }, []);

    const { rows, headers } = useMemo(() => {
        if (!config) return { rows: [], headers: [] };
        return parseCSV(config.csv);
    }, [config]);

    if (error) {
        return (
            <div
                data-testid="embed-error"
                className="min-h-screen w-full flex items-center justify-center bg-[#fdfcf7] text-[#0a0a0a] font-mono text-sm p-6 text-center"
            >
                <div>
                    <p className="font-display font-black text-3xl tracking-tighter">
                        ø
                    </p>
                    <p className="mt-2">
                        Missing or invalid chart data in URL.
                    </p>
                </div>
            </div>
        );
    }

    if (!config) {
        return (
            <div className="min-h-screen w-full bg-[#fdfcf7]" />
        );
    }

    return (
        <div
            data-testid="embed-page"
            className="h-screen w-full bg-[#fdfcf7] text-[#0a0a0a] grid p-4 sm:p-6 gap-3"
            style={{ gridTemplateRows: "auto 1fr" }}
        >
            <header className="flex items-end justify-between gap-3">
                <div>
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[#4a4a4a]">
                        chart
                    </p>
                    <h1
                        data-testid="embed-title"
                        className="font-display font-black text-xl sm:text-2xl tracking-tight"
                    >
                        {config.title || "Untitled"}
                    </h1>
                </div>
                <a
                    href={window.location.origin}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="embed-watermark"
                    className="font-mono text-[10px] uppercase tracking-widest border-2 border-[#0a0a0a] rounded-full px-2.5 py-1 bg-white hover:bg-[#ccff00] transition-colors"
                >
                    made with charty ↗
                </a>
            </header>
            <div
                data-testid="embed-chart"
                className="bg-white border-2 border-[#0a0a0a] rounded-2xl p-4 overflow-hidden"
                style={{ minHeight: 0 }}
            >
                <div className="w-full h-full">
                    <ChartRenderer
                        config={config}
                        rows={rows}
                        headers={headers}
                        animate
                    />
                </div>
            </div>
        </div>
    );
}
