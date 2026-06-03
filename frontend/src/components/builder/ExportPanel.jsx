import { toPng, toSvg } from "html-to-image";
import { toast } from "sonner";
import { saveChart } from "@/lib/storage";

export const ExportPanel = ({
    chartRef,
    title,
    buildPayload,
    setEmbedOpen,
    initialId,
}) => {
    const handleSave = () => {
        const payload = buildPayload();
        if (!payload.csv) return toast.error("Add some data first");
        const saved = saveChart({ id: initialId, ...payload });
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
            a.download = `${(title || "chart").replace(/[^a-z0-9]/gi, "-").toLowerCase()}.png`;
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
            a.download = `${(title || "chart").replace(/[^a-z0-9]/gi, "-").toLowerCase()}.svg`;
            a.click();
            toast.success("SVG downloaded");
        } catch {
            toast.error("Couldn't generate SVG");
        }
    };

    const handleCopyShare = async () => {
        try {
            const payload = buildPayload();
            const url = `${window.location.origin}/?d=${btoa(
                encodeURIComponent(JSON.stringify(payload)),
            )}#builder`;
            await navigator.clipboard.writeText(url);
            toast.success("Share link copied to clipboard");
        } catch {
            toast.error("Clipboard unavailable");
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            <button
                data-testid="btn-embed"
                onClick={() => setEmbedOpen(true)}
                className="magnet inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-body font-bold text-sm px-4 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
            >
                <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                >
                    <path d="M16 18 l6 -6 -6 -6 M8 6 l-6 6 6 6" />
                </svg>
                Embed
            </button>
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
    );
};

export default ExportPanel;
