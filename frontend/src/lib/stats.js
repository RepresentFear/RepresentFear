export function computeStats(rows, key) {
    const nums = rows.map((r) => r[key]).filter((v) => typeof v === "number");
    if (!nums.length) return null;
    const total = nums.reduce((a, b) => a + b, 0);
    const min = Math.min(...nums);
    const max = Math.max(...nums);
    const avg = total / nums.length;
    const sorted = [...nums].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
        sorted.length % 2 === 0
            ? (sorted[mid - 1] + sorted[mid]) / 2
            : sorted[mid];
    return { total, min, max, avg, median, count: nums.length };
}

export const fmt = (n) => {
    if (n === undefined || n === null || Number.isNaN(n)) return "—";
    if (Math.abs(n) >= 10000) return Math.round(n).toLocaleString();
    if (Number.isInteger(n)) return n.toString();
    return n.toFixed(1);
};
