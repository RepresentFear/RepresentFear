import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import Saved from "@/pages/Saved";
import Embed from "@/pages/Embed";
import CustomCursor from "@/components/CustomCursor";
import { ThemeProvider } from "@/lib/theme";

function AppChrome({ children }) {
    const { pathname } = useLocation();
    const isEmbed = pathname.startsWith("/embed");
    return (
        <>
            {!isEmbed && (
                <div className="blob-bg">
                    <div className="blob-3" />
                    <div className="blob-4" />
                </div>
            )}
            {!isEmbed && <div className="grain" />}
            {!isEmbed && <CustomCursor />}
            {children}
            {!isEmbed && (
                <Toaster
                    position="bottom-center"
                    toastOptions={{
                        style: {
                            background: "#0a0a0a",
                            color: "#fdfcf7",
                            border: "2px solid #0a0a0a",
                            borderRadius: "999px",
                            fontFamily: "Manrope, sans-serif",
                            fontWeight: 700,
                        },
                    }}
                />
            )}
        </>
    );
}

function App() {
    return (
        <ThemeProvider>
            <div className="App">
                <BrowserRouter>
                    <AppChrome>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/saved" element={<Saved />} />
                            <Route path="/embed" element={<Embed />} />
                        </Routes>
                    </AppChrome>
                </BrowserRouter>
            </div>
        </ThemeProvider>
    );
}

export default App;
