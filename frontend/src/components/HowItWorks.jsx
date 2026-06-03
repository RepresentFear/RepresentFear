const STEPS = [
    {
        n: "01",
        title: "Paste your data",
        body: "Drop a CSV, paste from a spreadsheet, or just type it out. We sniff out the columns automatically.",
        color: "#ccff00",
    },
    {
        n: "02",
        title: "Pick a vibe",
        body: "Bar, line, pie, scatter, donut, area. Then a palette — neon, pastel, sunset, or just plain black.",
        color: "#b28dff",
    },
    {
        n: "03",
        title: "Ship it",
        body: "Download a sharp PNG, copy a share link, or save the chart to your browser for next time.",
        color: "#a8d0ff",
    },
];

export const HowItWorks = () => {
    return (
        <section
            id="how"
            data-testid="how-section"
            className="relative px-5 sm:px-8 max-w-7xl mx-auto py-20 scroll-mt-20"
        >
            <div className="mb-12">
                <span className="inline-block bg-white border-2 border-[#0a0a0a] rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest brut-shadow-sm">
                    three steps
                </span>
                <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter mt-4 max-w-3xl">
                    The whole thing,
                    <span className="italic font-light"> in about 45 seconds.</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {STEPS.map((s, i) => (
                    <div
                        key={s.n}
                        data-testid={`step-${s.n}`}
                        className="bg-white border-2 border-[#0a0a0a] rounded-3xl p-7 brut-shadow flex flex-col gap-4 relative"
                    >
                        <div
                            className="w-20 h-20 rounded-2xl border-2 border-[#0a0a0a] flex items-center justify-center font-display font-black text-3xl brut-shadow-sm"
                            style={{ background: s.color }}
                        >
                            {s.n}
                        </div>
                        <h3 className="font-display font-black text-3xl leading-tight">
                            {s.title}
                        </h3>
                        <p className="font-body text-base text-[#2a2a2a]">
                            {s.body}
                        </p>
                        {i < STEPS.length - 1 && (
                            <svg
                                className="hidden md:block absolute -right-9 top-1/2 -translate-y-1/2 w-8 h-8 text-[#0a0a0a]"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path d="M5 12 h14 M13 6 l6 6 -6 6" />
                            </svg>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
