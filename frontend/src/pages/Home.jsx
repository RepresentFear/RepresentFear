import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ChartBuilder from "@/components/ChartBuilder";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
    const [initial, setInitial] = useState(null);
    const [version, setVersion] = useState(0);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const d = params.get("d");
        if (d) {
            try {
                const decoded = JSON.parse(decodeURIComponent(atob(d)));
                setInitial(decoded);
                setVersion((v) => v + 1);
            } catch {}
        }
    }, []);

    const loadIntoBuilder = (chart) => {
        setInitial(chart);
        setVersion((v) => v + 1);
    };

    return (
        <main data-testid="home-page">
            <Navbar />
            <Hero />
            <Marquee />
            <ChartBuilder key={version} initial={initial} />
            <Gallery onLoad={loadIntoBuilder} />
            <HowItWorks />
            <Pricing />
            <Footer />
        </main>
    );
}
