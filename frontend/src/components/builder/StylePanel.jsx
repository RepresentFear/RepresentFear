import { useState } from "react";
import { toast } from "sonner";
import {
    BUILT_IN_PALETTES,
    loadUserPalettes,
    saveUserPalette,
    deleteUserPalette,
    resolvePalette,
} from "@/lib/palettes";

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

const STACKABLE = new Set(["bar", "hbar", "area"]);

export const StylePanel = ({
    type,
    setType,
    palette,
    setPalette,
    headers,
    rows,
    xKey,
    setXKey,
    yKeys,
    setYKeys,
    customColors,
    setCustomColors,
    grid,
    setGrid,
    legend,
    setLegend,
    stacked,
    setStacked,
    userPalettes,
    setUserPalettes,
}) => {
    const [showSave, setShowSave] = useState(false);
    const [paletteName, setPaletteName] = useState("");

    const toggleY = (h) => {
        setYKeys((prev) =>
            prev.includes(h) ? prev.filter((k) => k !== h) : [...prev, h],
        );
    };

    const numericHeaders = headers.filter((h) =>
        rows.some((r) => typeof r[h] === "number"),
    );

    const colorFor = (k, i) => {
        if (customColors[k]) return customColors[k];
        const colors = resolvePalette(palette, userPalettes);
        return colors[i % colors.length];
    };

    const allPalettes = [
        ...Object.keys(BUILT_IN_PALETTES).map((id) => ({
            id,
            name: id,
            colors: BUILT_IN_PALETTES[id],
            user: false,
        })),
        ...userPalettes.map((p) => ({ ...p, user: true })),
    ];

    const handleSavePalette = () => {
        const name = paletteName.trim() || `My palette ${userPalettes.length + 1}`;
        // Build a 6-color palette from current resolved colors of yKeys, padded
        const baseColors = resolvePalette(palette, userPalettes);
        const colors = [];
        for (let i = 0; i < 6; i++) {
            const k = yKeys[i];
            if (k && customColors[k]) colors.push(customColors[k]);
            else colors.push(baseColors[i % baseColors.length]);
        }
        const saved = saveUserPalette({ name, colors });
        setUserPalettes(loadUserPalettes());
        setPalette(saved.id);
        setCustomColors({});
        setShowSave(false);
        setPaletteName("");
        toast.success(`Palette "${saved.name}" saved`);
    };

    const handleDeletePalette = (id) => {
        deleteUserPalette(id);
        const next = loadUserPalettes();
        setUserPalettes(next);
        if (palette === id) setPalette("neon");
        toast.success("Palette removed");
    };

    return (
        <div className="space-y-5">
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
                            <div key={h} className="flex items-center">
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
                    <div className="mt-2 flex items-center gap-3">
                        <button
                            data-testid="btn-reset-colors"
                            onClick={() => setCustomColors({})}
                            className="font-mono text-[10px] uppercase tracking-widest underline decoration-[#ff3366] decoration-2 underline-offset-4 hover:text-[#ff3366]"
                        >
                            reset custom colors
                        </button>
                        <button
                            data-testid="btn-open-save-palette"
                            onClick={() => setShowSave((s) => !s)}
                            className="font-mono text-[10px] uppercase tracking-widest underline decoration-[#7000ff] decoration-2 underline-offset-4 hover:text-[#7000ff]"
                        >
                            save as palette
                        </button>
                    </div>
                )}
                {showSave && (
                    <div
                        data-testid="save-palette-form"
                        className="mt-2 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg p-3 flex flex-wrap gap-2 items-center"
                    >
                        <input
                            data-testid="palette-name-input"
                            value={paletteName}
                            onChange={(e) => setPaletteName(e.target.value)}
                            placeholder="palette name"
                            className="flex-1 min-w-[140px] bg-white border-2 border-[#0a0a0a] rounded-md px-3 py-1.5 font-mono text-xs focus:outline-none"
                        />
                        <button
                            data-testid="btn-save-palette"
                            onClick={handleSavePalette}
                            className="bg-[#0a0a0a] text-[#fdfcf7] font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-md border-2 border-[#0a0a0a]"
                        >
                            save
                        </button>
                    </div>
                )}
            </div>

            <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                    Color palette
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                    {allPalettes.map((p) => (
                        <div
                            key={p.id}
                            className={`relative flex items-center gap-2 border-2 border-[#0a0a0a] rounded-lg p-2 transition-all ${
                                palette === p.id
                                    ? "bg-[#0a0a0a] text-[#fdfcf7] brut-shadow-sm"
                                    : "bg-white"
                            }`}
                        >
                            <button
                                data-testid={`palette-${p.id}`}
                                onClick={() => setPalette(p.id)}
                                className="flex items-center gap-2 flex-1 text-left"
                            >
                                <span className="flex">
                                    {p.colors.slice(0, 4).map((c, i) => (
                                        <span
                                            key={i}
                                            className="w-4 h-4 rounded-full border border-[#0a0a0a] -ml-1 first:ml-0"
                                            style={{ background: c }}
                                        />
                                    ))}
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-widest capitalize truncate">
                                    {p.name}
                                </span>
                            </button>
                            {p.user && (
                                <button
                                    data-testid={`palette-del-${p.id}`}
                                    onClick={() => handleDeletePalette(p.id)}
                                    aria-label="Delete palette"
                                    className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs hover:bg-[#ff3366] hover:text-white hover:border-[#ff3366]"
                                >
                                    ×
                                </button>
                            )}
                        </div>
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
                        <span className="font-mono text-xs">stacked</span>
                    </label>
                )}
            </div>
        </div>
    );
};

export default StylePanel;
