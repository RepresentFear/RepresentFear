import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const SIZES = [
    { id: "sm", label: "Small", w: 480, h: 320 },
    { id: "md", label: "Medium", w: 720, h: 480 },
    { id: "lg", label: "Large", w: 960, h: 600 },
];

export const EmbedDialog = ({ open, onClose, buildPayload }) => {
    const [sizeId, setSizeId] = useState("md");
    const [w, setW] = useState(720);
    const [h, setH] = useState(480);

    const size = SIZES.find((s) => s.id === sizeId) || {
        w,
        h,
    };
    const usingPreset = sizeId !== "custom";
    const finalW = usingPreset ? size.w : w;
    const finalH = usingPreset ? size.h : h;

    const payload = open ? buildPayload() : null;
    const encoded = payload
        ? btoa(encodeURIComponent(JSON.stringify(payload)))
        : "";
    const src = `${window.location.origin}/embed?d=${encoded}`;
    const code = `<iframe src="${src}" width="${finalW}" height="${finalH}" style="border:0;border-radius:16px" loading="lazy" title="${(payload?.title || "Charty chart").replace(/"/g, "&quot;")}"></iframe>`;

    const copy = async (text, label) => {
        try {
            await navigator.clipboard.writeText(text);
            toast.success(`${label} copied`);
        } catch {
            toast.error("Clipboard unavailable");
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    data-testid="embed-dialog"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 bg-[#0a0a0a]/60 backdrop-blur-md flex items-center justify-center p-5"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.94, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.94, y: 20, opacity: 0 }}
                        transition={{
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow-lg w-full max-w-3xl max-h-[90vh] overflow-auto"
                    >
                        <div className="p-6 border-b-2 border-[#0a0a0a] flex items-center justify-between">
                            <div>
                                <p className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                    embed
                                </p>
                                <h2 className="font-display font-black text-3xl tracking-tight mt-0.5">
                                    Drop this chart into anything.
                                </h2>
                            </div>
                            <button
                                data-testid="embed-close"
                                onClick={onClose}
                                aria-label="Close"
                                className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-white brut-shadow-sm brut-press flex items-center justify-center"
                            >
                                <svg
                                    className="w-4 h-4"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                >
                                    <path d="M6 6 l12 12 M18 6 l-12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6 space-y-5">
                            <div>
                                <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                    Size
                                </label>
                                <div className="mt-2 grid grid-cols-4 gap-2">
                                    {SIZES.map((s) => (
                                        <button
                                            key={s.id}
                                            data-testid={`embed-size-${s.id}`}
                                            onClick={() => setSizeId(s.id)}
                                            className={`border-2 border-[#0a0a0a] rounded-lg py-2 font-body font-bold text-xs transition-all ${
                                                sizeId === s.id
                                                    ? "bg-[#0a0a0a] text-[#fdfcf7] brut-shadow-sm"
                                                    : "bg-white hover:bg-[#ccff00]"
                                            }`}
                                        >
                                            {s.label}
                                            <div className="font-mono text-[9px] mt-0.5 opacity-70">
                                                {s.w}×{s.h}
                                            </div>
                                        </button>
                                    ))}
                                    <button
                                        data-testid="embed-size-custom"
                                        onClick={() => setSizeId("custom")}
                                        className={`border-2 border-[#0a0a0a] rounded-lg py-2 font-body font-bold text-xs transition-all ${
                                            sizeId === "custom"
                                                ? "bg-[#0a0a0a] text-[#fdfcf7] brut-shadow-sm"
                                                : "bg-white hover:bg-[#ccff00]"
                                        }`}
                                    >
                                        Custom
                                    </button>
                                </div>
                                {sizeId === "custom" && (
                                    <div className="mt-3 flex items-center gap-2 font-mono text-xs">
                                        <span>W</span>
                                        <input
                                            data-testid="embed-w"
                                            type="number"
                                            min={200}
                                            max={2000}
                                            value={w}
                                            onChange={(e) =>
                                                setW(Number(e.target.value) || 0)
                                            }
                                            className="w-24 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-md px-2 py-1.5"
                                        />
                                        <span>×</span>
                                        <span>H</span>
                                        <input
                                            data-testid="embed-h"
                                            type="number"
                                            min={200}
                                            max={2000}
                                            value={h}
                                            onChange={(e) =>
                                                setH(Number(e.target.value) || 0)
                                            }
                                            className="w-24 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-md px-2 py-1.5"
                                        />
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                    Live preview
                                </label>
                                <div className="mt-2 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-2xl p-4 overflow-auto">
                                    {open && (
                                        <iframe
                                            data-testid="embed-preview"
                                            src={src}
                                            width={finalW}
                                            height={finalH}
                                            style={{
                                                border: 0,
                                                borderRadius: 12,
                                                display: "block",
                                                margin: "0 auto",
                                                maxWidth: "100%",
                                            }}
                                            title="embed-preview"
                                            loading="lazy"
                                        />
                                    )}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                        Embed code
                                    </label>
                                    <button
                                        data-testid="embed-copy-code"
                                        onClick={() => copy(code, "Embed code")}
                                        className="font-mono text-[10px] uppercase tracking-widest underline decoration-2 decoration-[#7000ff] underline-offset-4 hover:text-[#7000ff]"
                                    >
                                        copy
                                    </button>
                                </div>
                                <textarea
                                    data-testid="embed-code"
                                    readOnly
                                    value={code}
                                    onFocus={(e) => e.target.select()}
                                    className="w-full h-28 bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg p-3 font-mono text-xs resize-none focus:outline-none"
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                                        Direct link
                                    </label>
                                    <button
                                        data-testid="embed-copy-url"
                                        onClick={() => copy(src, "Direct link")}
                                        className="font-mono text-[10px] uppercase tracking-widest underline decoration-2 decoration-[#7000ff] underline-offset-4 hover:text-[#7000ff]"
                                    >
                                        copy
                                    </button>
                                </div>
                                <input
                                    data-testid="embed-url"
                                    readOnly
                                    value={src}
                                    onFocus={(e) => e.target.select()}
                                    className="w-full bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg p-3 font-mono text-xs focus:outline-none"
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default EmbedDialog;
