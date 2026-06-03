const X_LABELS_NUMERIC = [
    ["month", ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]],
    ["day", ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]],
    ["quarter", ["Q1", "Q2", "Q3", "Q4"]],
    ["category", ["A", "B", "C", "D", "E", "F"]],
    ["product", ["Alpha", "Beta", "Gamma", "Delta", "Echo", "Foxtrot"]],
    ["city", ["NYC", "Tokyo", "Lagos", "Berlin", "Lima", "Paris"]],
];

const TYPES = ["bar", "line", "area", "pie", "donut", "scatter", "radar", "hbar"];
const PALETTES = ["neon", "pastel", "sunset", "mono"];
const TITLES = [
    "Untitled experiment",
    "Friday energy",
    "Coffee economics",
    "Plants per shelf",
    "Random thoughts per hour",
    "Daydreams by mood",
    "Snack votes",
    "Trail mix breakdown",
];

const Y_NAMES = [
    "value",
    "score",
    "count",
    "level",
    "rating",
    "votes",
    "minutes",
    "stars",
];

export function randomChart() {
    const [xKey, xs] = X_LABELS_NUMERIC[
        Math.floor(Math.random() * X_LABELS_NUMERIC.length)
    ];
    const ySeriesCount = 1 + Math.floor(Math.random() * 2);
    const yKeys = [];
    const usedYNames = new Set();
    while (yKeys.length < ySeriesCount) {
        const n = Y_NAMES[Math.floor(Math.random() * Y_NAMES.length)];
        if (!usedYNames.has(n)) {
            usedYNames.add(n);
            yKeys.push(n);
        }
    }

    const header = [xKey, ...yKeys].join(",");
    const lines = xs.map((label) => {
        const vals = yKeys.map(() => Math.floor(Math.random() * 90) + 10);
        return [label, ...vals].join(",");
    });
    const csv = [header, ...lines].join("\n");

    return {
        title: TITLES[Math.floor(Math.random() * TITLES.length)],
        csv,
        type: TYPES[Math.floor(Math.random() * TYPES.length)],
        palette: PALETTES[Math.floor(Math.random() * PALETTES.length)],
        xKey,
        yKeys,
        grid: Math.random() > 0.3,
        legend: Math.random() > 0.3,
        stacked: Math.random() > 0.5,
        customColors: {},
    };
}
