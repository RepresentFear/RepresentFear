import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import Saved from "@/pages/Saved";

function App() {
    return (
        <div className="App">
            <div className="blob-bg">
                <div className="blob-3" />
                <div className="blob-4" />
            </div>
            <div className="grain" />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/saved" element={<Saved />} />
                </Routes>
            </BrowserRouter>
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
        </div>
    );
}

export default App;
