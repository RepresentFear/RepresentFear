import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { parseCSV, SAMPLE_DATA } from "@/lib/csv";
import { randomChart } from "@/lib/random";
import { ChartRenderer } from "@/components/ChartRenderer";
import { loadUserPalettes, resolvePalette } from "@/lib/palettes";
import DataPanel from "@/components/builder/DataPanel";
import StylePanel from "@/components/builder/StylePanel";
import ExportPanel from "@/components/builder/ExportPanel";
import StatsPanel from "@/components/builder/StatsPanel";
import EmbedDialog from "@/components/builder/EmbedDialog";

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
    const [dataView, setDataView] = useState("csv");
    const [embedOpen, setEmbedOpen] = useState(false);
    const [userPalettes, setUserPalettes] = useState([]);
    const chartRef = useRef(null);

    useEffect(() => {
        setUserPalettes(loadUserPalettes());
    }, []);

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

    const paletteColors = resolvePalette(palette, userPalettes);

    const config = {
        type,
        palette,
        paletteColors,
        xKey,
        yKeys,
        grid,
        legend,
        stacked,
        customColors,
    };

    const buildPayload = () => ({
        title,
        csv,
        type,
        palette,
        paletteColors,
        xKey,
        yKeys,
        grid,
        legend,
        stacked,
        customColors,
    });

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
                {/* Controls */}
                <div
                    data-testid="builder-controls"
                    className="lg:col-span-2 bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow-lg p-6 space-y-5"
                >
                    <DataPanel
                        title={title}
                        setTitle={setTitle}
                        csv={csv}
                        setCsv={setCsv}
                        rows={rows}
                        headers={headers}
                        dataView={dataView}
                        setDataView={setDataView}
                    />
                    <div className="dotted-rule" />
                    <StylePanel
                        type={type}
                        setType={setType}
                        palette={palette}
                        setPalette={setPalette}
                        headers={headers}
                        rows={rows}
                        xKey={xKey}
                        setXKey={setXKey}
                        yKeys={yKeys}
                        setYKeys={setYKeys}
                        customColors={customColors}
                        setCustomColors={setCustomColors}
                        grid={grid}
                        setGrid={setGrid}
                        legend={legend}
                        setLegend={setLegend}
                        stacked={stacked}
                        setStacked={setStacked}
                        userPalettes={userPalettes}
                        setUserPalettes={setUserPalettes}
                    />
                </div>

                {/* Preview */}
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
                        <ExportPanel
                            chartRef={chartRef}
                            title={title}
                            buildPayload={buildPayload}
                            setEmbedOpen={setEmbedOpen}
                            initialId={initial?.id}
                        />
                    </div>

                    <div
                        ref={chartRef}
                        data-testid="chart-canvas"
                        className="flex-1 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-2xl p-5 min-h-[360px] text-[#0a0a0a]"
                        style={{ minHeight: 360 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={
                                    type +
                                    palette +
                                    Object.keys(customColors).join(",")
                                }
                                initial={{ opacity: 0, scale: 0.97 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{
                                    duration: 0.45,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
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

                    {yKeys[0] && <StatsPanel rows={rows} yKey={yKeys[0]} />}
                </div>
            </div>

            <EmbedDialog
                open={embedOpen}
                onClose={() => setEmbedOpen(false)}
                buildPayload={buildPayload}
            />
        </section>
    );
};

export default ChartBuilder;
