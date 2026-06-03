import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChartRenderer } from "@/components/ChartRenderer";
import { parseCSV } from "@/lib/csv";
import { loadCharts, deleteChart } from "@/lib/storage";

export default function Saved() {
    const [charts, setCharts] = useState([]);

    useEffect(() => {
        setCharts(loadCharts());
    }, []);

    const handleDelete = (id, title) => {
        deleteChart(id);
        setCharts(loadCharts());
        toast.success(`Deleted "${title}"`);
    };

    return (
        <main data-testid="saved-page">
            <Navbar />
            <section className="pt-32 pb-20 px-5 sm:px-8 max-w-7xl mx-auto min-h-screen">
                <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
                    <div>
                        <span className="inline-block bg-white border-2 border-[#0a0a0a] rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest brut-shadow-sm">
                            your library
                        </span>
                        <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter mt-4">
                            Saved charts
                        </h1>
                        <p className="font-body text-base text-[#2a2a2a] mt-3 max-w-md">
                            Everything you save lives right here, in this
                            browser. Clear your cookies and they vanish.
                        </p>
                    </div>
                    <Link
                        to="/#builder"
                        data-testid="new-chart-cta"
                        className="inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full border-2 border-[#0a0a0a] brut-shadow brut-press"
                    >
                        New chart
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        >
                            <path d="M12 5 v14 M5 12 h14" />
                        </svg>
                    </Link>
                </div>

                {charts.length === 0 ? (
                    <div
                        data-testid="saved-empty"
                        className="bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow p-12 text-center max-w-2xl mx-auto"
                    >
                        <div className="text-7xl font-display font-black tracking-tighter">
                            ø
                        </div>
                        <h2 className="font-display font-black text-3xl mt-4">
                            Nothing here yet.
                        </h2>
                        <p className="font-body text-base text-[#2a2a2a] mt-2">
                            Make your first chart and hit Save — it'll show up here.
                        </p>
                        <Link
                            to="/#builder"
                            className="inline-flex items-center gap-2 mt-6 bg-[#ccff00] text-[#0a0a0a] font-body font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                        >
                            Make one now
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {charts.map((c) => {
                            const { headers, rows } = parseCSV(c.csv);
                            return (
                                <article
                                    key={c.id}
                                    data-testid={`saved-card-${c.id}`}
                                    className="bg-white border-2 border-[#0a0a0a] rounded-3xl brut-shadow overflow-hidden flex flex-col"
                                >
                                    <div className="bg-[#fdfcf7] border-b-2 border-[#0a0a0a] h-52 p-4">
                                        <ChartRenderer
                                            config={{
                                                type: c.type,
                                                palette: c.palette,
                                                xKey: c.xKey,
                                                yKeys: c.yKeys,
                                                grid: c.grid,
                                                legend: c.legend,
                                            }}
                                            rows={rows}
                                            headers={headers}
                                        />
                                    </div>
                                    <div className="p-5 flex items-center justify-between">
                                        <div className="min-w-0">
                                            <h3 className="font-display font-black text-xl truncate">
                                                {c.title || "Untitled"}
                                            </h3>
                                            <p className="font-mono text-[10px] uppercase tracking-widest mt-1 text-[#4a4a4a]">
                                                {c.type} · {c.palette}
                                            </p>
                                        </div>
                                        <button
                                            data-testid={`delete-${c.id}`}
                                            onClick={() =>
                                                handleDelete(c.id, c.title)
                                            }
                                            className="w-9 h-9 rounded-full border-2 border-[#0a0a0a] bg-white hover:bg-[#ff3366] hover:text-[#fdfcf7] flex items-center justify-center brut-shadow-sm transition-colors"
                                            aria-label="Delete chart"
                                        >
                                            <svg
                                                className="w-4 h-4"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.5"
                                            >
                                                <path d="M3 6 h18 M8 6 V4 a2 2 0 0 1 2 -2 h4 a2 2 0 0 1 2 2 v2 M6 6 l1 14 a2 2 0 0 0 2 2 h6 a2 2 0 0 0 2 -2 l1 -14" />
                                            </svg>
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
            <Footer />
        </main>
    );
}
