// lightweight CSV/TSV parser — supports headers and numeric coercion
export function parseCSV(text) {
    if (!text || !text.trim()) return { headers: [], rows: [] };
    const trimmed = text.trim();
    // detect delimiter
    const first = trimmed.split(/\r?\n/)[0];
    let delim = ",";
    if (first.includes("\t")) delim = "\t";
    else if (first.includes(";") && !first.includes(",")) delim = ";";

    const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const split = (line) => {
        // simple split with quote support
        const out = [];
        let cur = "";
        let inQ = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                inQ = !inQ;
            } else if (ch === delim && !inQ) {
                out.push(cur);
                cur = "";
            } else {
                cur += ch;
            }
        }
        out.push(cur);
        return out.map((s) => s.trim());
    };

    const headers = split(lines[0]);
    const rows = lines.slice(1).map((line) => {
        const cells = split(line);
        const obj = {};
        headers.forEach((h, i) => {
            const v = cells[i] ?? "";
            const num = Number(v);
            obj[h] = v !== "" && !Number.isNaN(num) ? num : v;
        });
        return obj;
    });
    return { headers, rows };
}

export const SAMPLE_DATA = `month,sales,visitors
Jan,420,1200
Feb,510,1450
Mar,680,1820
Apr,590,1640
May,820,2100
Jun,940,2380
Jul,1100,2700
Aug,1280,2980`;
