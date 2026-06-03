import { useEffect, useRef } from "react";

const HOT_SELECTORS = [
    "a",
    "button",
    "[role='button']",
    ".magnet",
    "[data-cursor='hot']",
];
const TEXT_SELECTORS = ["input", "textarea", "[contenteditable='true']"];

export const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(pointer: coarse)").matches) return;

        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let rx = mx;
        let ry = my;
        let raf;

        const update = () => {
            // lerp ring towards mouse
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
            raf = requestAnimationFrame(update);
        };
        raf = requestAnimationFrame(update);

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
        };

        const setHot = (hot, text = false) => {
            dot.classList.toggle("is-hot", hot && !text);
            ring.classList.toggle("is-hot", hot && !text);
            ring.classList.toggle("is-text", text);
        };

        const onOver = (e) => {
            const target = e.target;
            if (!(target instanceof Element)) return;
            const text = TEXT_SELECTORS.some((sel) => target.closest(sel));
            const hot = HOT_SELECTORS.some((sel) => target.closest(sel));
            setHot(hot, text);
        };

        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseover", onOver);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseover", onOver);
        };
    }, []);

    return (
        <>
            <div ref={ringRef} className="cur-ring" aria-hidden />
            <div ref={dotRef} className="cur-dot" aria-hidden />
        </>
    );
};

export default CustomCursor;
