const KEY = "charty.savedCharts.v1";

export function loadCharts() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return [];
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

export function saveChart(chart) {
    const charts = loadCharts();
    const id = chart.id || crypto.randomUUID();
    const next = {
        ...chart,
        id,
        createdAt: chart.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    const existing = charts.findIndex((c) => c.id === id);
    if (existing >= 0) charts[existing] = next;
    else charts.unshift(next);
    localStorage.setItem(KEY, JSON.stringify(charts));
    return next;
}

export function deleteChart(id) {
    const charts = loadCharts().filter((c) => c.id !== id);
    localStorage.setItem(KEY, JSON.stringify(charts));
}

export function getChart(id) {
    return loadCharts().find((c) => c.id === id);
}
