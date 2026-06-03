export const Footer = () => {
    return (
        <footer
            data-testid="footer"
            className="relative mt-10 border-t-2 border-[#0a0a0a] bg-[#0a0a0a] text-[#fdfcf7]"
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
                    <div className="md:col-span-2">
                        <h3 className="font-display font-black text-7xl sm:text-8xl lg:text-9xl tracking-tighter leading-[0.85]">
                            Make a <br />
                            <span className="text-[#ccff00]">chart.</span>
                        </h3>
                        <p className="font-body text-base text-[#cccccc] mt-6 max-w-md">
                            No accounts. No upsells. Just a builder that
                            respects your time and your data.
                        </p>
                        <a
                            href="#builder"
                            data-testid="footer-cta"
                            className="inline-flex items-center gap-2 mt-8 bg-[#ccff00] text-[#0a0a0a] font-body font-bold uppercase tracking-wider text-sm px-7 py-4 rounded-full border-2 border-[#ccff00] hover:bg-[#fdfcf7] hover:border-[#fdfcf7] transition-colors"
                        >
                            Start building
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
                    </div>
                    <div className="space-y-6">
                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-[#777]">
                                explore
                            </p>
                            <ul className="mt-3 space-y-1.5 font-body">
                                <li>
                                    <a href="#builder" className="hover:text-[#ccff00]">
                                        Builder
                                    </a>
                                </li>
                                <li>
                                    <a href="#gallery" className="hover:text-[#ccff00]">
                                        Gallery
                                    </a>
                                </li>
                                <li>
                                    <a href="#how" className="hover:text-[#ccff00]">
                                        How it works
                                    </a>
                                </li>
                                <li>
                                    <a href="#pricing" className="hover:text-[#ccff00]">
                                        Pricing
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-mono text-[10px] uppercase tracking-widest text-[#777]">
                                say hi
                            </p>
                            <ul className="mt-3 space-y-1.5 font-body">
                                <li>
                                    <a href="mailto:hi@charty.app" className="hover:text-[#ccff00]">
                                        hi@charty.app
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-[#ccff00]">
                                        @charty
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mt-16 pt-6 border-t border-[#333] flex flex-wrap justify-between gap-3 font-mono text-xs text-[#777]">
                    <span>© {new Date().getFullYear()} Charty. Made with care, not algorithms.</span>
                    <span>v1.0 · all charts live in your browser.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
