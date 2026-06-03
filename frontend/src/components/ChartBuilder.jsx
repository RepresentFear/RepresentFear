import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { toast } from "sonner";
import { parseCSV, SAMPLE_DATA } from "@/lib/csv";
import { saveChart } from "@/lib/storage";
import { ChartRenderer, PALETTES } from "@/components/ChartRenderer";

const CHART_TYPES = [
    { id: "bar", label: "Bar" },
    { id: "line", label: "Line" },
    { id: "area", label: "Area" },
    { id: "pie", label: "Pie" },
    { id: "donut", label: "Donut" },
    { id: "scatter", label: "Scatter" },
];

const PALETTE_KEYS = Object.keys(PALETTES);

export const ChartBuilder = ({ initial }) => {
    const [csv, setCsv] = useState(initial?.csv || SAMPLE_DATA);
    const [title, setTitle] = useState(initial?.title || "Monthly sales");
    const [type, setType] = useState(initial?.type || "bar");
    const [palette, setPalette] = useState(initial?.palette || "neon");
    const [xKey, setXKey] = useState(initial?.xKey || "");
    const [yKeys, setYKeys] = useState(initial?.yKeys || []);
    const [grid, setGrid] = useState(initial?.grid ?? true);
    const [legend, setLegend] = useState(initial?.legend ?? true);
    const chartRef = useRef(null);

    const { headers, rows } = useMemo(() => parseCSV(csv), [csv]);

    // Auto-select X/Y on data change if not set or invalid
    useEffect(() => {
        if (headers.length === 0) return;
        if (!headers.includes(xKey)) setXKey(headers[0]);
        const numericHeaders = headers.filter((h) =>
            rows.some((r) => typeof r[h] === "number"),
        );
        const validY = yKeys.filter((k) => numericHeaders.includes(k));
        if (validY.length === 0 && numericHeaders.length > 0) {
            setYKeys(numericHeaders.slice(0, 2));
        } else if (validY.length !== yKeys.length) {
            setYKeys(validY);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [headers.join("|")]);

    const config = { type, palette, xKey, yKeys, grid, legend };

    const handleSave = () => {
        if (!rows.length) {
            toast.error("Add some data first");
            return;
        }
        const saved = saveChart({
            id: initial?.id,
            title,
            csv,
            type,
            palette,
            xKey,
            yKeys,
            grid,
            legend,
        });
        toast.success(`Saved "${saved.title}" to your browser`);
    };

    const handleDownload = async () => {
        if (!chartRef.current) return;
        try {
            const dataUrl = await toPng(chartRef.current, {
                cacheBust: true,
                backgroundColor: "#fdfcf7",
                pixelRatio: 2,
                skipFonts: true,
            });
            const a = document.createElement("a");
            a.href = dataUrl;
            a.download = `${title.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "chart"}.png`;
            a.click();
            toast.success("PNG downloaded");
        } catch (e) {
            toast.error("Couldn't generate PNG");
        }
    };

    const handleCopyShare = async () => {
        try {
            const url = `${window.location.origin}/?d=${btoa(
                encodeURIComponent(
                    JSON.stringify({
                        title,
                        csv,
                        type,
                        palette,
                        xKey,
                        yKeys,
                        grid,
                        legend,
                    }),
                ),
            )}`;
            await navigator.clipboard.writeText(url);
            toast.success("Share link copied to clipboard");
        } catch {
            toast.error("Clipboard unavailable");
        }
    };

    const toggleY = (h) => {
        setYKeys((prev) =>
            prev.includes(h) ? prev.filter((k) => k !== h) : [...prev, h],
        );
    };

    const numericHeaders = headers.filter((h) =>
        rows.some((r) => typeof r[h] === "number"),
    );

    return (
        <section
            id="builder"
            data-testid="chart-builder-section"
            className="relative px-5 sm:px-8 max-w-7xl mx-auto py-20 scroll-mt-20"
        >
            <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
                <div>
                    <span className="inline-block bg-white border-2 border-[#0a0a0a] rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest brut-shadow-sm">
                        the builder
                    </span>
                    <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter mt-4">
                        Build a chart.
                        <br />
                        <span className="italic font-light">
                            Right here, right now.
                        </span>
                    </h2>
                </div>
                <p className="font-body text-base text-[#2a2a2a] max-w-sm">
                    Edit the CSV, pick a vibe, watch the chart redraw live.
                    Save to your browser or download a crisp PNG.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Controls Panel */}
                <div
                    data-testid="builder-controls"
                    className="lg:col-span-2 bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow-lg p-6 space-y-5"
                >
                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            Title
                        </label>
                        <input
                            data-testid="input-title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="mt-2 w-full bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg px-4 py-3 font-display font-bold text-lg focus:outline-none focus:translate-x-[-2px] focus:translate-y-[-2px] focus:shadow-[4px_4px_0_#0a0a0a] transition-all"
                            placeholder="Untitled chart"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                Data (CSV)
                            </label>
                            <button
                                data-testid="btn-load-sample"
                                onClick={() => setCsv(SAMPLE_DATA)}
                                className="font-mono text-[10px] uppercase tracking-widest underline decoration-2 decoration-[#b28dff] underline-offset-4 hover:text-[#7000ff]"
                            >
                                load sample
                            </button>
                        </div>
                        <textarea
                            data-testid="input-csv"
                            value={csv}
                            onChange={(e) => setCsv(e.target.value)}
                            spellCheck={false}
                            className="w-full h-44 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg px-4 py-3 font-mono text-xs leading-relaxed focus:outline-none focus:shadow-[4px_4px_0_#0a0a0a] transition-all resize-none"
                        />
                        <p className="font-mono text-[10px] text-[#4a4a4a] mt-1">
                            {rows.length} rows · {headers.length} columns
                        </p>
                    </div>

                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            Chart type
                        </label>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                            {CHART_TYPES.map((t) => (
                                <button
                                    key={t.id}
                                    data-testid={`type-${t.id}`}
                                    onClick={() => setType(t.id)}
                                    className={`border-2 border-[#0a0a0a] rounded-lg py-2.5 font-body font-bold text-sm transition-all ${
                                        type === t.id
                                            ? "bg-[#0a0a0a] text-[#fdfcf7] brut-shadow-sm"
                                            : "bg-white hover:bg-[#ccff00]"
                                    }`}
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            X axis
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {headers.map((h) => (
                                <button
                                    key={h}
                                    data-testid={`x-${h}`}
                                    onClick={() => setXKey(h)}
                                    className={`border-2 border-[#0a0a0a] rounded-full px-3 py-1.5 font-mono text-xs ${
                                        xKey === h
                                            ? "bg-[#b28dff] text-[#0a0a0a]"
                                            : "bg-white hover:bg-[#e7dcff]"
                                    }`}
                                >
                                    {h}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            Y axis (numeric)
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {numericHeaders.length === 0 && (
                                <span className="font-mono text-xs text-[#4a4a4a]">
                                    no numeric columns
                                </span>
                            )}
                            {numericHeaders.map((h) => (
                                <button
                                    key={h}
                                    data-testid={`y-${h}`}
                                    onClick={() => toggleY(h)}
                                    className={`border-2 border-[#0a0a0a] rounded-full px-3 py-1.5 font-mono text-xs ${
                                        yKeys.includes(h)
                                            ? "bg-[#ccff00]"
                                            : "bg-white hover:bg-[#f0ffba]"
                                    }`}
                                >
                                    {h}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            Color palette
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            {PALETTE_KEYS.map((p) => (
                                <button
                                    key={p}
                                    data-testid={`palette-${p}`}
                                    onClick={() => setPalette(p)}
                                    className={`flex items-center gap-2 border-2 border-[#0a0a0a] rounded-lg p-2 transition-all ${
                                        palette === p
                                            ? "bg-[#0a0a0a] text-[#fdfcf7] brut-shadow-sm"
                                            : "bg-white"
                                    }`}
                                >
                                    <span className="flex">
                                        {PALETTES[p]
                                            .slice(0, 4)
                                            .map((c, i) => (
                                                <span
                                                    key={i}
                                                    className="w-4 h-4 rounded-full border border-[#0a0a0a] -ml-1 first:ml-0"
                                                    style={{
                                                        background: c,
                                                    }}
                                                />
                                            ))}
                                    </span>
                                    <span className="font-mono text-[10px] uppercase tracking-widest capitalize">
                                        {p}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                data-testid="toggle-grid"
                                type="checkbox"
                                checked={grid}
                                onChange={(e) => setGrid(e.target.checked)}
                                className="w-4 h-4 accent-[#0a0a0a]"
                            />
                            <span className="font-mono text-xs">grid</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                data-testid="toggle-legend"
                                type="checkbox"
                                checked={legend}
                                onChange={(e) => setLegend(e.target.checked)}
                                className="w-4 h-4 accent-[#0a0a0a]"
                            />
                            <span className="font-mono text-xs">legend</span>
                        </label>
                    </div>
                </div>

                {/* Preview Panel */}
                <div
                    data-testid="builder-preview"
                    className="lg:col-span-3 bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow-lg p-6 flex flex-col min-h-[560px]"
                >
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                Preview
                            </p>
                            <h3
                                data-testid="preview-title"
                                className="font-display font-black text-2xl tracking-tight"
                            >
                                {title || "Untitled"}
                            </h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <button
                                data-testid="btn-share"
                                onClick={handleCopyShare}
                                className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path d="M4 12 v8 a2 2 0 0 0 2 2 h12 a2 2 0 0 0 2 -2 v-8 M16 6 l-4 -4 -4 4 M12 2 v13" />
                                </svg>
                                Share
                            </button>
                            <button
                                data-testid="btn-save"
                                onClick={handleSave}
                                className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path d="M19 21 L12 16 L5 21 V5 a2 2 0 0 1 2-2 h10 a2 2 0 0 1 2 2 z" />
                                </svg>
                                Save
                            </button>
                            <button
                                data-testid="btn-download"
                                onClick={handleDownload}
                                className="inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path d="M12 3 v14 M6 11 l6 6 6 -6 M5 21 h14" />
                                </svg>
                                PNG
                            </button>
                        </div>
                    </div>

                    <div
                        ref={chartRef}
                        data-testid="chart-canvas"
                        className="flex-1 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-2xl p-5 min-h-[420px]"
                        style={{ minHeight: 420 }}
                    >
                        <div className="h-full w-full">
                            <ChartRenderer
                                config={config}
                                rows={rows}
                                headers={headers}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ChartBuilder;
