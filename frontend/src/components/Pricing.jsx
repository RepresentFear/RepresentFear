import { motion } from "framer-motion";

const TIERS = [
    {
        id: "free",
        name: "Free",
        price: "$0",
        period: "forever",
        tag: "you are here",
        features: [
            "Unlimited charts",
            "All 6 chart types",
            "PNG export",
            "Browser-local saves",
            "Share links",
        ],
        bg: "bg-white",
        accent: "#0a0a0a",
        cta: "Start building",
        href: "#builder",
    },
    {
        id: "pro",
        name: "Pro",
        price: "$8",
        period: "/ month",
        tag: "coming soon",
        features: [
            "Everything in Free",
            "SVG + PDF export",
            "Custom palettes & fonts",
            "Cloud sync across devices",
            "Embed in Notion / sites",
            "Priority chart wizards",
        ],
        bg: "bg-[#ccff00]",
        accent: "#0a0a0a",
        cta: "Notify me",
        href: "#builder",
        featured: true,
    },
    {
        id: "team",
        name: "Team",
        price: "$24",
        period: "/ seat / mo",
        tag: "for groups",
        features: [
            "Everything in Pro",
            "Shared workspaces",
            "Brand color presets",
            "Role-based access",
            "Audit history",
            "Slack & email reports",
        ],
        bg: "bg-[#b28dff]",
        accent: "#0a0a0a",
        cta: "Talk to us",
        href: "mailto:hi@charty.app",
    },
];

export const Pricing = () => {
    return (
        <section
            id="pricing"
            data-testid="pricing-section"
            className="relative px-5 sm:px-8 max-w-7xl mx-auto py-20 scroll-mt-20"
        >
            <div className="mb-12 flex items-end justify-between flex-wrap gap-6">
                <div>
                    <span className="inline-block bg-white border-2 border-[#0a0a0a] rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest brut-shadow-sm">
                        pricing
                    </span>
                    <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tighter mt-4">
                        Pay nothing.
                        <br />
                        <span className="italic font-light">
                            Or pay a little.
                        </span>
                    </h2>
                </div>
                <p className="font-body text-base text-[#2a2a2a] max-w-sm">
                    The core builder will always be free. Paid plans help
                    us keep the lights on (and the charts pretty).
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TIERS.map((t, i) => (
                    <motion.div
                        key={t.id}
                        data-testid={`tier-${t.id}`}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{
                            duration: 0.7,
                            delay: i * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
                        className={`${t.bg} border-2 border-[#0a0a0a] rounded-3xl p-7 brut-shadow flex flex-col gap-5 ${
                            t.featured
                                ? "md:-translate-y-4 md:scale-[1.02]"
                                : ""
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <h3 className="font-display font-black text-3xl">
                                {t.name}
                            </h3>
                            <span className="font-mono text-[10px] uppercase tracking-widest bg-[#0a0a0a] text-[#fdfcf7] rounded-full px-2.5 py-1">
                                {t.tag}
                            </span>
                        </div>
                        <div className="flex items-end gap-1">
                            <span className="font-display font-black text-6xl tracking-tighter">
                                {t.price}
                            </span>
                            <span className="font-mono text-xs uppercase tracking-widest pb-2.5">
                                {t.period}
                            </span>
                        </div>
                        <ul className="space-y-2.5 flex-1">
                            {t.features.map((f) => (
                                <li
                                    key={f}
                                    className="font-body font-medium text-sm flex items-start gap-2"
                                >
                                    <svg
                                        className="w-4 h-4 mt-0.5 shrink-0"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#0a0a0a"
                                        strokeWidth="3"
                                    >
                                        <path d="M5 12 l5 5 9 -10" />
                                    </svg>
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <a
                            href={t.href}
                            data-testid={`tier-cta-${t.id}`}
                            className={`inline-flex items-center justify-center gap-2 font-body font-bold uppercase tracking-wider text-sm px-6 py-3.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press ${
                                t.featured
                                    ? "bg-[#0a0a0a] text-[#fdfcf7]"
                                    : "bg-white text-[#0a0a0a]"
                            }`}
                        >
                            {t.cta}
                            <svg
                                className="w-4 h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path d="M5 12 h14 M13 6 l6 6 -6 6" />
                            </svg>
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Pricing;
