import { useEffect, useMemo, useRef, useState } from "react";
import { toPng, toSvg } from "html-to-image";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { parseCSV, SAMPLE_DATA } from "@/lib/csv";
import { saveChart } from "@/lib/storage";
import { randomChart } from "@/lib/random";
import { ChartRenderer, PALETTES } from "@/components/ChartRenderer";

const CHART_TYPES = [
    { id: "bar", label: "Bar" },
    { id: "hbar", label: "H-Bar" },
    { id: "line", label: "Line" },
    { id: "area", label: "Area" },
    { id: "pie", label: "Pie" },
    { id: "donut", label: "Donut" },
    { id: "scatter", label: "Scatter" },
    { id: "radar", label: "Radar" },
];

const PALETTE_KEYS = Object.keys(PALETTES);
const STACKABLE = new Set(["bar", "hbar", "area"]);

function rowsToCsv(headers, rows) {
    if (!headers.length) return "";
    const lines = [headers.join(",")];
    for (const r of rows) lines.push(headers.map((h) => r[h] ?? "").join(","));
    return lines.join("\n");
}

function computeStats(rows, key) {
    const nums = rows.map((r) => r[key]).filter((v) => typeof v === "number");
    if (!nums.length) return null;
    const total = nums.reduce((a, b) => a + b, 0);
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const avg = total / nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    return { total, min, max, avg, median, count: nums.length };
}

const fmt = (n) => {
    if (n === undefined || n === null || Number.isNaN(n)) return "—";
    if (Math.abs(n) >= 10000) return Math.round(n).toLocaleString();
    if (Number.isInteger(n)) return n.toString();
    return n.toFixed(1);
};

export const ChartBuilder = ({ initial }) => {
    const [csv, setCsv] = useState(initial?.csv || SAMPLE_DATA);
    const [title, setTitle] = useState(initial?.title || "Monthly sales");
    const [type, setType] = useState(initial?.type || "bar");
    const [palette, setPalette] = useState(initial?.palette || "neon");
    const [xKey, setXKey] = useState(initial?.xKey || "");
    const [yKeys, setYKeys] = useState(initial?.yKeys || []);
    const [grid, setGrid] = useState(initial?.grid ?? true);
    const [legend, setLegend] = useState(initial?.legend ?? true);
    const [stacked, setStacked] = useState(initial?.stacked ?? false);
    const [customColors, setCustomColors] = useState(
        initial?.customColors || {},
    );
    const [dataView, setDataView] = useState("csv"); // 'csv' | 'table'
    const [dragOver, setDragOver] = useState(false);
    const chartRef = useRef(null);
    const fileInputRef = useRef(null);

    const { headers, rows } = useMemo(() => parseCSV(csv), [csv]);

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

    const config = {
        type,
        palette,
        xKey,
        yKeys,
        grid,
        legend,
        stacked,
        customColors,
    };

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
            stacked,
            customColors,
        });
        toast.success(`Saved "${saved.title}" to your browser`);
    };

    const handleDownloadPNG = async () => {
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
        } catch {
            toast.error("Couldn't generate PNG");
        }
    };

    const handleDownloadSVG = async () => {
        if (!chartRef.current) return;
        try {
            const dataUrl = await toSvg(chartRef.current, {
                cacheBust: true,
                backgroundColor: "#fdfcf7",
                skipFonts: true,
            });
            const a = document.createElement("a");
            a.href = dataUrl;
            a.download = `${title.replace(/[^a-z0-9]/gi, "-").toLowerCase() || "chart"}.svg`;
            a.click();
            toast.success("SVG downloaded");
        } catch {
            toast.error("Couldn't generate SVG");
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
                        stacked,
                        customColors,
                    }),
                ),
            )}#builder`;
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

    const handleSurprise = () => {
        const r = randomChart();
        setTitle(r.title);
        setCsv(r.csv);
        setType(r.type);
        setPalette(r.palette);
        setXKey(r.xKey);
        setYKeys(r.yKeys);
        setGrid(r.grid);
        setLegend(r.legend);
        setStacked(r.stacked);
        setCustomColors({});
        toast.success("Surprise! A fresh chart for you.");
    };

    // file upload (drag-drop + click)
    const handleFiles = async (files) => {
        const file = files?.[0];
        if (!file) return;
        const text = await file.text();
        setCsv(text);
        setTitle(file.name.replace(/\.[^.]+$/, "") || title);
        toast.success(`Loaded ${file.name}`);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
    };

    // editable table
    const updateCell = (rowIdx, key, value) => {
        const newRows = rows.map((r, i) =>
            i === rowIdx ? { ...r, [key]: value } : r,
        );
        // coerce numeric strings
        for (const r of newRows) {
            for (const h of headers) {
                const v = r[h];
                if (typeof v === "string" && v !== "" && !Number.isNaN(Number(v))) {
                    r[h] = Number(v);
                }
            }
        }
        setCsv(rowsToCsv(headers, newRows));
    };

    const addRow = () => {
        const newRow = {};
        headers.forEach((h) => (newRow[h] = ""));
        setCsv(rowsToCsv(headers, [...rows, newRow]));
    };

    const removeRow = (i) => {
        const newRows = rows.filter((_, idx) => idx !== i);
        setCsv(rowsToCsv(headers, newRows));
    };

    const numericHeaders = headers.filter((h) =>
        rows.some((r) => typeof r[h] === "number"),
    );

    const stats = yKeys[0] ? computeStats(rows, yKeys[0]) : null;
    const colorFor = (k, i) =>
        customColors[k] || (PALETTES[palette] || PALETTES.neon)[i % PALETTES[palette].length];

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
                <div className="flex flex-col items-end gap-3">
                    <p className="font-body text-base text-[#2a2a2a] max-w-sm text-right">
                        Edit the CSV, drag a file, or just play. Watch the
                        chart redraw live.
                    </p>
                    <button
                        data-testid="btn-surprise"
                        onClick={handleSurprise}
                        className="magnet inline-flex items-center gap-2 bg-[#ccff00] text-[#0a0a0a] font-body font-bold uppercase tracking-wider text-sm px-5 py-3 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
                    >
                        <svg
                            className="w-4 h-4 spin-slow"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
                            <path d="M12 2v4 M12 18v4 M4.93 4.93l2.83 2.83 M16.24 16.24l2.83 2.83 M2 12h4 M18 12h4 M4.93 19.07l2.83-2.83 M16.24 7.76l2.83-2.83" />
                        </svg>
                        Surprise me
                    </button>
                </div>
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
                        <div className="flex items-center justify-between mb-2 gap-2">
                            <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                Data
                            </label>
                            <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
                                <button
                                    data-testid="view-csv"
                                    onClick={() => setDataView("csv")}
                                    className={`${dataView === "csv" ? "text-[#7000ff] underline decoration-2 underline-offset-4" : "text-[#4a4a4a]"}`}
                                >
                                    csv
                                </button>
                                <button
                                    data-testid="view-table"
                                    onClick={() => setDataView("table")}
                                    className={`${dataView === "table" ? "text-[#7000ff] underline decoration-2 underline-offset-4" : "text-[#4a4a4a]"}`}
                                >
                                    table
                                </button>
                                <button
                                    data-testid="btn-load-sample"
                                    onClick={() => setCsv(SAMPLE_DATA)}
                                    className="text-[#4a4a4a] hover:text-[#7000ff]"
                                >
                                    sample
                                </button>
                            </div>
                        </div>

                        {dataView === "csv" ? (
                            <div
                                className={`dropzone bg-[#fdfcf7] border-2 ${dragOver ? "is-dragover border-[#7000ff]" : "border-[#0a0a0a]"} rounded-lg overflow-hidden`}
                                onDragOver={(e) => {
                                    e.preventDefault();
                                    setDragOver(true);
                                }}
                                onDragLeave={() => setDragOver(false)}
                                onDrop={onDrop}
                                data-testid="dropzone"
                            >
                                <textarea
                                    data-testid="input-csv"
                                    value={csv}
                                    onChange={(e) => setCsv(e.target.value)}
                                    spellCheck={false}
                                    className="w-full h-44 bg-transparent px-4 py-3 font-mono text-xs leading-relaxed focus:outline-none resize-none"
                                />
                                <div className="px-4 py-2 border-t-2 border-dashed border-[#0a0a0a]/30 flex items-center justify-between">
                                    <span className="font-mono text-[10px] text-[#4a4a4a]">
                                        drop a .csv file or
                                    </span>
                                    <button
                                        data-testid="btn-upload"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="font-mono text-[10px] uppercase tracking-widest underline decoration-2 decoration-[#7000ff] underline-offset-4 hover:text-[#7000ff]"
                                    >
                                        browse
                                    </button>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".csv,.tsv,.txt"
                                        className="hidden"
                                        onChange={(e) => handleFiles(e.target.files)}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg overflow-auto max-h-56">
                                <table className="w-full text-xs font-mono" data-testid="data-table">
                                    <thead className="bg-[#0a0a0a] text-[#fdfcf7]">
                                        <tr>
                                            {headers.map((h) => (
                                                <th
                                                    key={h}
                                                    className="px-2 py-1.5 text-left font-bold uppercase tracking-widest text-[10px]"
                                                >
                                                    {h}
                                                </th>
                                            ))}
                                            <th />
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rows.map((r, i) => (
                                            <tr
                                                key={i}
                                                className="border-b border-[#0a0a0a]/15"
                                            >
                                                {headers.map((h) => (
                                                    <td key={h} className="p-0">
                                                        <input
                                                            data-testid={`cell-${i}-${h}`}
                                                            value={r[h] ?? ""}
                                                            onChange={(e) =>
                                                                updateCell(
                                                                    i,
                                                                    h,
                                                                    e.target.value,
                                                                )
                                                            }
                                                            className="cell-input"
                                                        />
                                                    </td>
                                                ))}
                                                <td className="px-1">
                                                    <button
                                                        data-testid={`row-del-${i}`}
                                                        onClick={() => removeRow(i)}
                                                        aria-label="Remove row"
                                                        className="w-5 h-5 rounded-full border border-[#0a0a0a] flex items-center justify-center hover:bg-[#ff3366] hover:text-white"
                                                    >
                                                        ×
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <button
                                    data-testid="row-add"
                                    onClick={addRow}
                                    className="w-full px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest border-t-2 border-dashed border-[#0a0a0a]/40 hover:bg-[#ccff00]"
                                >
                                    + add row
                                </button>
                            </div>
                        )}

                        <p className="font-mono text-[10px] text-[#4a4a4a] mt-1">
                            {rows.length} rows · {headers.length} columns
                        </p>
                    </div>

                    <div>
                        <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                            Chart type
                        </label>
                        <div className="mt-2 grid grid-cols-4 gap-2">
                            {CHART_TYPES.map((t) => (
                                <button
                                    key={t.id}
                                    data-testid={`type-${t.id}`}
                                    onClick={() => setType(t.id)}
                                    className={`border-2 border-[#0a0a0a] rounded-lg py-2 font-body font-bold text-xs transition-all ${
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
                                    className={`border-2 border-[#0a0a0a] rounded-full px-3 py-1.5 font-mono text-xs transition-all ${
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
                            Y axis (numeric) · click swatch for custom color
                        </label>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {numericHeaders.length === 0 && (
                                <span className="font-mono text-xs text-[#4a4a4a]">
                                    no numeric columns
                                </span>
                            )}
                            {numericHeaders.map((h) => {
                                const active = yKeys.includes(h);
                                const idx = yKeys.indexOf(h);
                                const c = colorFor(h, idx >= 0 ? idx : 0);
                                return (
                                    <div
                                        key={h}
                                        className="flex items-center"
                                    >
                                        <button
                                            data-testid={`y-${h}`}
                                            onClick={() => toggleY(h)}
                                            className={`border-2 border-[#0a0a0a] rounded-l-full px-3 py-1.5 font-mono text-xs transition-all ${
                                                active
                                                    ? "bg-[#ccff00]"
                                                    : "bg-white hover:bg-[#f0ffba]"
                                            }`}
                                        >
                                            {h}
                                        </button>
                                        <label
                                            className={`relative w-6 h-[30px] border-2 border-l-0 border-[#0a0a0a] rounded-r-full cursor-pointer overflow-hidden ${active ? "" : "opacity-40 pointer-events-none"}`}
                                            style={{ background: c }}
                                            data-testid={`y-color-${h}`}
                                        >
                                            <input
                                                type="color"
                                                value={c}
                                                onChange={(e) =>
                                                    setCustomColors((cur) => ({
                                                        ...cur,
                                                        [h]: e.target.value,
                                                    }))
                                                }
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            />
                                        </label>
                                    </div>
                                );
                            })}
                        </div>
                        {Object.keys(customColors).length > 0 && (
                            <button
                                data-testid="btn-reset-colors"
                                onClick={() => setCustomColors({})}
                                className="mt-2 font-mono text-[10px] uppercase tracking-widest underline decoration-[#ff3366] decoration-2 underline-offset-4 hover:text-[#ff3366]"
                            >
                                reset custom colors
                            </button>
                        )}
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
                                                    style={{ background: c }}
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

                    <div className="flex items-center gap-4 pt-2 flex-wrap">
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
                        {STACKABLE.has(type) && (
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    data-testid="toggle-stacked"
                                    type="checkbox"
                                    checked={stacked}
                                    onChange={(e) => setStacked(e.target.checked)}
                                    className="w-4 h-4 accent-[#0a0a0a]"
                                />
                                <span className="font-mono text-xs">
                                    stacked
                                </span>
                            </label>
                        )}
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
                                className="magnet inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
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
                                className="magnet inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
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
                                data-testid="btn-download-svg"
                                onClick={handleDownloadSVG}
                                className="magnet inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                            >
                                SVG
                            </button>
                            <button
                                data-testid="btn-download"
                                onClick={handleDownloadPNG}
                                className="magnet inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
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
                        className="flex-1 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-2xl p-5 min-h-[360px] text-[#0a0a0a]"
                        style={{ minHeight: 360 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={type + palette + Object.keys(customColors).join(",")}
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full w-full"
                            >
                                <ChartRenderer
                                    config={config}
                                    rows={rows}
                                    headers={headers}
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Stats panel */}
                    {stats && yKeys.length > 0 && (
                        <div
                            data-testid="stats-panel"
                            className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2"
                        >
                            {[
                                { k: "total", v: stats.total, label: "Total" },
                                { k: "avg", v: stats.avg, label: "Avg" },
                                { k: "min", v: stats.min, label: "Min" },
                                { k: "max", v: stats.max, label: "Max" },
                                { k: "median", v: stats.median, label: "Median" },
                            ].map((s) => (
                                <div
                                    key={s.k}
                                    data-testid={`stat-${s.k}`}
                                    className="bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-xl px-3 py-2 brut-shadow-sm count-up"
                                >
                                    <div className="font-mono text-[9px] uppercase tracking-widest text-[#4a4a4a]">
                                        {s.label}
                                    </div>
                                    <div className="font-display font-black text-xl leading-none mt-1">
                                        {fmt(s.v)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ChartBuilder;
