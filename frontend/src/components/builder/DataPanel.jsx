import { useRef, useState } from "react";
import { toast } from "sonner";
import { SAMPLE_DATA } from "@/lib/csv";

export const DataPanel = ({
    title,
    setTitle,
    csv,
    setCsv,
    rows,
    headers,
    dataView,
    setDataView,
}) => {
    const fileInputRef = useRef(null);
    const [dragOver, setDragOver] = useState(false);

    const rowsToCsv = (hs, rs) => {
        if (!hs.length) return "";
        const lines = [hs.join(",")];
        for (const r of rs) lines.push(hs.map((h) => r[h] ?? "").join(","));
        return lines.join("\n");
    };

    const handleFiles = async (files) => {
        const file = files?.[0];
        if (!file) return;
        const text = await file.text();
        setCsv(text);
        if (!title || title === "Monthly sales")
            setTitle(file.name.replace(/\.[^.]+$/, "") || title);
        toast.success(`Loaded ${file.name}`);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
    };

    const updateCell = (rowIdx, key, value) => {
        const newRows = rows.map((r, i) =>
            i === rowIdx ? { ...r, [key]: value } : r,
        );
        for (const r of newRows) {
            for (const h of headers) {
                const v = r[h];
                if (
                    typeof v === "string" &&
                    v !== "" &&
                    !Number.isNaN(Number(v))
                )
                    r[h] = Number(v);
            }
        }
        setCsv(rowsToCsv(headers, newRows));
    };

    const addRow = () => {
        const newRow = {};
        headers.forEach((h) => (newRow[h] = ""));
        setCsv(rowsToCsv(headers, [...rows, newRow]));
    };

    const removeRow = (i) => {
        setCsv(rowsToCsv(headers, rows.filter((_, idx) => idx !== i)));
    };

    return (
        <div className="space-y-5">
            <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                    Title
                </label>
                <input
                    data-testid="input-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-2 w-full bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg px-4 py-3 font-display font-bold text-lg focus:outline-none focus:translate-x-[-2px] focus:translate-y-[-2px] focus:shadow-[4px_4px_0_#0a0a0a] transition-all"
                    placeholder="Untitled chart"
                />
            </div>

            <div>
                <div className="flex items-center justify-between mb-2 gap-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#4a4a4a]">
                        Data
                    </label>
                    <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
                        <button
                            data-testid="view-csv"
                            onClick={() => setDataView("csv")}
                            className={`${dataView === "csv" ? "text-[#7000ff] underline decoration-2 underline-offset-4" : "text-[#4a4a4a]"}`}
                        >
                            csv
                        </button>
                        <button
                            data-testid="view-table"
                            onClick={() => setDataView("table")}
                            className={`${dataView === "table" ? "text-[#7000ff] underline decoration-2 underline-offset-4" : "text-[#4a4a4a]"}`}
                        >
                            table
                        </button>
                        <button
                            data-testid="btn-load-sample"
                            onClick={() => setCsv(SAMPLE_DATA)}
                            className="text-[#4a4a4a] hover:text-[#7000ff]"
                        >
                            sample
                        </button>
                    </div>
                </div>

                {dataView === "csv" ? (
                    <div
                        className={`dropzone bg-[#fdfcf7] border-2 ${dragOver ? "is-dragover border-[#7000ff]" : "border-[#0a0a0a]"} rounded-lg overflow-hidden`}
                        onDragOver={(e) => {
                            e.preventDefault();
                            setDragOver(true);
                        }}
                        onDragLeave={() => setDragOver(false)}
                        onDrop={onDrop}
                        data-testid="dropzone"
                    >
                        <textarea
                            data-testid="input-csv"
                            value={csv}
                            onChange={(e) => setCsv(e.target.value)}
                            spellCheck={false}
                            className="w-full h-44 bg-transparent px-4 py-3 font-mono text-xs leading-relaxed focus:outline-none resize-none"
                        />
                        <div className="px-4 py-2 border-t-2 border-dashed border-[#0a0a0a]/30 flex items-center justify-between">
                            <span className="font-mono text-[10px] text-[#4a4a4a]">
                                drop a .csv file or
                            </span>
                            <button
                                data-testid="btn-upload"
                                onClick={() => fileInputRef.current?.click()}
                                className="font-mono text-[10px] uppercase tracking-widest underline decoration-2 decoration-[#7000ff] underline-offset-4 hover:text-[#7000ff]"
                            >
                                browse
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".csv,.tsv,.txt"
                                className="hidden"
                                onChange={(e) => handleFiles(e.target.files)}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="bg-[#fdfcf7] border-2 border-[#0a0a0a] rounded-lg overflow-auto max-h-56">
                        <table className="w-full text-xs font-mono" data-testid="data-table">
                            <thead className="bg-[#0a0a0a] text-[#fdfcf7]">
                                <tr>
                                    {headers.map((h) => (
                                        <th
                                            key={h}
                                            className="px-2 py-1.5 text-left font-bold uppercase tracking-widest text-[10px]"
                                        >
                                            {h}
                                        </th>
                                    ))}
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r, i) => (
                                    <tr key={i} className="border-b border-[#0a0a0a]/15">
                                        {headers.map((h) => (
                                            <td key={h} className="p-0">
                                                <input
                                                    data-testid={`cell-${i}-${h}`}
                                                    value={r[h] ?? ""}
                                                    onChange={(e) => updateCell(i, h, e.target.value)}
                                                    className="cell-input"
                                                />
                                            </td>
                                        ))}
                                        <td className="px-1">
                                            <button
                                                data-testid={`row-del-${i}`}
                                                onClick={() => removeRow(i)}
                                                aria-label="Remove row"
                                                className="w-5 h-5 rounded-full border border-[#0a0a0a] flex items-center justify-center hover:bg-[#ff3366] hover:text-white"
                                            >
                                                ×
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button
                            data-testid="row-add"
                            onClick={addRow}
                            className="w-full px-2 py-1.5 font-mono text-[10px] uppercase tracking-widest border-t-2 border-dashed border-[#0a0a0a]/40 hover:bg-[#ccff00]"
                        >
                            + add row
                        </button>
                    </div>
                )}

                <p className="font-mono text-[10px] text-[#4a4a4a] mt-1">
                    {rows.length} rows · {headers.length} columns
                </p>
            </div>
        </div>
    );
};

export default DataPanel;
