const ITEMS = [
    "bar charts",
    "line charts",
    "donuts",
    "scatter plots",
    "pie charts",
    "area charts",
    "csv import",
    "png export",
    "share links",
    "browser saves",
    "neon palettes",
];

export const Marquee = () => {
    return (
        <div
            data-testid="marquee"
            className="relative bg-[#0a0a0a] text-[#fdfcf7] border-y-2 border-[#0a0a0a] py-5 overflow-hidden"
        >
            <div className="marquee whitespace-nowrap">
                {[...ITEMS, ...ITEMS].map((t, i) => (
                    <span
                        key={i}
                        className="flex items-center gap-12 font-display font-black text-4xl tracking-tighter"
                    >
                        <span>{t}</span>
                        <span className="text-[#ccff00]">★</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Marquee;
