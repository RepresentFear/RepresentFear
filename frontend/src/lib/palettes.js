const KEY = "charty.palettes.v1";

export const BUILT_IN_PALETTES = {
    neon: ["#ccff00", "#0a0a0a", "#7000ff", "#ff3366", "#00e5ff", "#ff9900"],
    pastel: ["#b28dff", "#a8d0ff", "#ffb8a8", "#ccff00", "#ffd8a8", "#bdf2c7"],
    mono: ["#0a0a0a", "#3a3a3a", "#6a6a6a", "#9a9a9a", "#c4c4c4", "#e4e4e4"],
    sunset: ["#ff3366", "#ff9900", "#ffd400", "#7000ff", "#00e5ff", "#ccff00"],
};

export function loadUserPalettes() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return [];
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

export function saveUserPalette(palette) {
    const list = loadUserPalettes();
    const id = palette.id || `user:${crypto.randomUUID().slice(0, 8)}`;
    const next = { ...palette, id };
    const i = list.findIndex((p) => p.id === id);
    if (i >= 0) list[i] = next;
    else list.unshift(next);
    localStorage.setItem(KEY, JSON.stringify(list));
    return next;
}

export function deleteUserPalette(id) {
    const next = loadUserPalettes().filter((p) => p.id !== id);
    localStorage.setItem(KEY, JSON.stringify(next));
}

/**
 * Resolve a palette id (built-in name or user:* id) into a 6-color array.
 * Falls back to neon.
 */
export function resolvePalette(id, userPalettes) {
    if (BUILT_IN_PALETTES[id]) return BUILT_IN_PALETTES[id];
    const user = (userPalettes || loadUserPalettes()).find((p) => p.id === id);
    if (user) return user.colors;
    return BUILT_IN_PALETTES.neon;
}
