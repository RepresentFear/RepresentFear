import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme";

const links = [
    { id: "builder", label: "Builder", href: "#builder" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "how", label: "How it works", href: "#how" },
    { id: "pricing", label: "Pricing", href: "#pricing" },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const onHome = location.pathname === "/";
    const { theme, toggle } = useTheme();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            data-testid="navbar"
            className={`fixed top-0 left-0 right-0 z-40 transition-all ${
                scrolled
                    ? "glass border-b-2 border-[#0a0a0a]"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
                <Link
                    to="/"
                    data-testid="logo-link"
                    className="flex items-center gap-2 group magnet"
                >
                    <div className="w-9 h-9 bg-[#ccff00] border-2 border-[#0a0a0a] rounded-md flex items-center justify-center brut-shadow-sm group-hover:rotate-[-6deg] transition-transform">
                        <svg
                            viewBox="0 0 24 24"
                            className="w-5 h-5"
                            fill="none"
                            stroke="#0a0a0a"
                            strokeWidth="3"
                            strokeLinecap="square"
                        >
                            <path d="M4 20 L4 14 M10 20 L10 8 M16 20 L16 11 M22 20 L22 4" />
                        </svg>
                    </div>
                    <span className="font-display font-black text-xl tracking-tighter">
                        charty<span className="text-[#b28dff]">.</span>
                    </span>
                </Link>

                {onHome && (
                    <div className="hidden md:flex items-center gap-1">
                        {links.map((l) => (
                            <a
                                key={l.id}
                                href={l.href}
                                data-testid={`nav-${l.id}`}
                                className="magnet font-body font-bold text-sm px-4 py-2 rounded-full hover:bg-[#0a0a0a] hover:text-[#fdfcf7] transition-colors"
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>
                )}

                <div className="flex items-center gap-2">
                    <button
                        data-testid="theme-toggle"
                        onClick={toggle}
                        aria-label="Toggle theme"
                        className="magnet w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-white brut-shadow-sm brut-press flex items-center justify-center"
                    >
                        {theme === "light" ? (
                            <svg
                                className="w-4 h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                            </svg>
                        ) : (
                            <svg
                                className="w-4 h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2 M12 20v2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M2 12h2 M20 12h2 M4.93 19.07l1.41-1.41 M17.66 6.34l1.41-1.41" />
                            </svg>
                        )}
                    </button>
                    <Link
                        to="/saved"
                        data-testid="nav-saved"
                        className="magnet hidden sm:inline-flex items-center gap-1.5 font-body font-bold text-sm px-4 py-2 rounded-full border-2 border-[#0a0a0a] bg-white brut-shadow-sm brut-press"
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
                        Saved
                    </Link>
                    {onHome ? (
                        <a
                            href="#builder"
                            data-testid="nav-cta"
                            className="magnet inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold text-sm px-5 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                        >
                            Make a chart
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
                    ) : (
                        <Link
                            to="/"
                            data-testid="nav-home"
                            className="magnet inline-flex items-center gap-2 bg-[#0a0a0a] text-[#fdfcf7] font-body font-bold text-sm px-5 py-2.5 rounded-full border-2 border-[#0a0a0a] brut-shadow-sm brut-press"
                        >
                            Home
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
