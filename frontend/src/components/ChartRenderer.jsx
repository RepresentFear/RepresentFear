import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

export const PALETTES = {
    neon: ["#ccff00", "#0a0a0a", "#7000ff", "#ff3366", "#00e5ff", "#ff9900"],
    pastel: ["#b28dff", "#a8d0ff", "#ffb8a8", "#ccff00", "#ffd8a8", "#bdf2c7"],
    mono: ["#0a0a0a", "#3a3a3a", "#6a6a6a", "#9a9a9a", "#c4c4c4", "#e4e4e4"],
    sunset: ["#ff3366", "#ff9900", "#ffd400", "#7000ff", "#00e5ff", "#ccff00"],
};

export const ChartRenderer = ({ config, rows, headers }) => {
    const { type, xKey, yKeys, palette, grid, legend } = config;
    const colors = PALETTES[palette] || PALETTES.neon;

    if (!rows || rows.length === 0) {
        return (
            <div
                data-testid="chart-empty"
                className="flex flex-col items-center justify-center h-full w-full font-body text-[#4a4a4a] gap-3 p-10 text-center"
            >
                <svg
                    className="w-12 h-12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a0a0a"
                    strokeWidth="2"
                >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9 h18 M9 3 v18" />
                </svg>
                <p className="font-mono text-xs uppercase tracking-widest">
                    Paste data to see the chart
                </p>
            </div>
        );
    }

    if (!xKey || yKeys.length === 0) {
        return (
            <div
                data-testid="chart-config-needed"
                className="flex items-center justify-center h-full font-mono text-xs uppercase tracking-widest text-[#4a4a4a]"
            >
                Pick X and Y columns →
            </div>
        );
    }

    const common = (
        <>
            {grid && (
                <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#0a0a0a"
                    opacity={0.15}
                />
            )}
            <XAxis
                dataKey={xKey}
                stroke="#0a0a0a"
                tick={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 11,
                    fill: "#0a0a0a",
                }}
                axisLine={{ stroke: "#0a0a0a", strokeWidth: 2 }}
                tickLine={{ stroke: "#0a0a0a" }}
            />
            <YAxis
                stroke="#0a0a0a"
                tick={{
                    fontFamily: "JetBrains Mono",
                    fontSize: 11,
                    fill: "#0a0a0a",
                }}
                axisLine={{ stroke: "#0a0a0a", strokeWidth: 2 }}
                tickLine={{ stroke: "#0a0a0a" }}
            />
            <Tooltip
                contentStyle={{
                    background: "#fdfcf7",
                    border: "2px solid #0a0a0a",
                    borderRadius: 8,
                    fontFamily: "JetBrains Mono",
                    fontSize: 12,
                    boxShadow: "4px 4px 0 #0a0a0a",
                }}
                cursor={{ fill: "#0a0a0a", opacity: 0.06 }}
            />
            {legend && (
                <Legend
                    wrapperStyle={{
                        fontFamily: "Manrope",
                        fontSize: 12,
                        fontWeight: 700,
                    }}
                />
            )}
        </>
    );

    if (type === "bar") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rows}>
                    {common}
                    {yKeys.map((k, i) => (
                        <Bar
                            key={k}
                            dataKey={k}
                            fill={colors[i % colors.length]}
                            stroke="#0a0a0a"
                            strokeWidth={2}
                            radius={[4, 4, 0, 0]}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        );
    }

    if (type === "line") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rows}>
                    {common}
                    {yKeys.map((k, i) => (
                        <Line
                            key={k}
                            type="monotone"
                            dataKey={k}
                            stroke={colors[i % colors.length]}
                            strokeWidth={3}
                            dot={{
                                r: 4,
                                stroke: "#0a0a0a",
                                strokeWidth: 2,
                                fill: colors[i % colors.length],
                            }}
                            activeDot={{
                                r: 7,
                                stroke: "#0a0a0a",
                                strokeWidth: 2,
                            }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        );
    }

    if (type === "area") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={rows}>
                    <defs>
                        {yKeys.map((k, i) => (
                            <linearGradient
                                key={k}
                                id={`grad-${i}`}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor={colors[i % colors.length]}
                                    stopOpacity={0.9}
                                />
                                <stop
                                    offset="100%"
                                    stopColor={colors[i % colors.length]}
                                    stopOpacity={0.15}
                                />
                            </linearGradient>
                        ))}
                    </defs>
                    {common}
                    {yKeys.map((k, i) => (
                        <Area
                            key={k}
                            type="monotone"
                            dataKey={k}
                            stroke={colors[i % colors.length]}
                            strokeWidth={3}
                            fill={`url(#grad-${i})`}
                        />
                    ))}
                </AreaChart>
            </ResponsiveContainer>
        );
    }

    if (type === "pie" || type === "donut") {
        const k = yKeys[0];
        return (
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Tooltip
                        contentStyle={{
                            background: "#fdfcf7",
                            border: "2px solid #0a0a0a",
                            borderRadius: 8,
                            fontFamily: "JetBrains Mono",
                            fontSize: 12,
                        }}
                    />
                    {legend && (
                        <Legend
                            wrapperStyle={{
                                fontFamily: "Manrope",
                                fontSize: 12,
                                fontWeight: 700,
                            }}
                        />
                    )}
                    <Pie
                        data={rows}
                        dataKey={k}
                        nameKey={xKey}
                        innerRadius={type === "donut" ? "55%" : 0}
                        outerRadius="85%"
                        stroke="#0a0a0a"
                        strokeWidth={2}
                        label={{
                            fontFamily: "JetBrains Mono",
                            fontSize: 11,
                            fill: "#0a0a0a",
                        }}
                    >
                        {rows.map((_, i) => (
                            <Cell
                                key={i}
                                fill={colors[i % colors.length]}
                            />
                        ))}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        );
    }

    if (type === "scatter") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                    {common}
                    {yKeys.map((k, i) => (
                        <Scatter
                            key={k}
                            data={rows}
                            dataKey={k}
                            fill={colors[i % colors.length]}
                            stroke="#0a0a0a"
                            strokeWidth={2}
                        />
                    ))}
                </ScatterChart>
            </ResponsiveContainer>
        );
    }

    return null;
};

export default ChartRenderer;
