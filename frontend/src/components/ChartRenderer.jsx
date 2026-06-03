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
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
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

const getColor = (config, key, idx) => {
    if (config.customColors && config.customColors[key]) {
        return config.customColors[key];
    }
    const palette = PALETTES[config.palette] || PALETTES.neon;
    return palette[idx % palette.length];
};

export const ChartRenderer = ({ config, rows, headers, animate = true }) => {
    const { type, xKey, yKeys, grid, legend, stacked } = config;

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
                    stroke="currentColor"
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

    const animDur = animate ? 700 : 0;

    const tooltipStyle = {
        background: "#fdfcf7",
        border: "2px solid #0a0a0a",
        borderRadius: 8,
        fontFamily: "JetBrains Mono",
        fontSize: 12,
        boxShadow: "4px 4px 0 #0a0a0a",
        color: "#0a0a0a",
    };
    const axisTickStyle = {
        fontFamily: "JetBrains Mono",
        fontSize: 11,
        fill: "currentColor",
    };
    const axisLine = { stroke: "currentColor", strokeWidth: 2 };

    const cartesianCommon = (
        <>
            {grid && (
                <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="currentColor"
                    opacity={0.15}
                />
            )}
            <Tooltip
                contentStyle={tooltipStyle}
                cursor={{ fill: "currentColor", opacity: 0.06 }}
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
                    <XAxis
                        dataKey={xKey}
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    <YAxis
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    {cartesianCommon}
                    {yKeys.map((k, i) => (
                        <Bar
                            key={k}
                            dataKey={k}
                            fill={getColor(config, k, i)}
                            stroke="currentColor"
                            strokeWidth={2}
                            radius={[4, 4, 0, 0]}
                            stackId={stacked ? "s1" : undefined}
                            animationDuration={animDur}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        );
    }

    if (type === "hbar") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rows} layout="vertical">
                    <XAxis
                        type="number"
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    <YAxis
                        type="category"
                        dataKey={xKey}
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                        width={70}
                    />
                    {cartesianCommon}
                    {yKeys.map((k, i) => (
                        <Bar
                            key={k}
                            dataKey={k}
                            fill={getColor(config, k, i)}
                            stroke="currentColor"
                            strokeWidth={2}
                            radius={[0, 4, 4, 0]}
                            stackId={stacked ? "s1" : undefined}
                            animationDuration={animDur}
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
                    <XAxis
                        dataKey={xKey}
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    <YAxis
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    {cartesianCommon}
                    {yKeys.map((k, i) => (
                        <Line
                            key={k}
                            type="monotone"
                            dataKey={k}
                            stroke={getColor(config, k, i)}
                            strokeWidth={3}
                            dot={{
                                r: 4,
                                stroke: "currentColor",
                                strokeWidth: 2,
                                fill: getColor(config, k, i),
                            }}
                            activeDot={{
                                r: 7,
                                stroke: "currentColor",
                                strokeWidth: 2,
                            }}
                            animationDuration={animDur}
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
                                id={`grad-${i}-${k}`}
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor={getColor(config, k, i)}
                                    stopOpacity={0.9}
                                />
                                <stop
                                    offset="100%"
                                    stopColor={getColor(config, k, i)}
                                    stopOpacity={0.15}
                                />
                            </linearGradient>
                        ))}
                    </defs>
                    <XAxis
                        dataKey={xKey}
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    <YAxis
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    {cartesianCommon}
                    {yKeys.map((k, i) => (
                        <Area
                            key={k}
                            type="monotone"
                            dataKey={k}
                            stroke={getColor(config, k, i)}
                            strokeWidth={3}
                            fill={`url(#grad-${i}-${k})`}
                            stackId={stacked ? "s1" : undefined}
                            animationDuration={animDur}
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
                    <Tooltip contentStyle={tooltipStyle} />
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
                        stroke="currentColor"
                        strokeWidth={2}
                        animationDuration={animDur}
                        label={{
                            fontFamily: "JetBrains Mono",
                            fontSize: 11,
                            fill: "currentColor",
                        }}
                    >
                        {rows.map((_, i) => {
                            const palette =
                                PALETTES[config.palette] || PALETTES.neon;
                            return (
                                <Cell
                                    key={i}
                                    fill={palette[i % palette.length]}
                                />
                            );
                        })}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
        );
    }

    if (type === "scatter") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                    <XAxis
                        dataKey={xKey}
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    <YAxis
                        stroke="currentColor"
                        tick={axisTickStyle}
                        axisLine={axisLine}
                        tickLine={{ stroke: "currentColor" }}
                    />
                    {cartesianCommon}
                    {yKeys.map((k, i) => (
                        <Scatter
                            key={k}
                            data={rows}
                            dataKey={k}
                            fill={getColor(config, k, i)}
                            stroke="currentColor"
                            strokeWidth={2}
                            animationDuration={animDur}
                        />
                    ))}
                </ScatterChart>
            </ResponsiveContainer>
        );
    }

    if (type === "radar") {
        return (
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={rows} outerRadius="75%">
                    <PolarGrid stroke="currentColor" opacity={0.25} />
                    <PolarAngleAxis
                        dataKey={xKey}
                        tick={axisTickStyle}
                        stroke="currentColor"
                    />
                    <PolarRadiusAxis tick={axisTickStyle} stroke="currentColor" />
                    {yKeys.map((k, i) => (
                        <Radar
                            key={k}
                            name={k}
                            dataKey={k}
                            stroke={getColor(config, k, i)}
                            fill={getColor(config, k, i)}
                            fillOpacity={0.35}
                            strokeWidth={2}
                            animationDuration={animDur}
                        />
                    ))}
                    <Tooltip contentStyle={tooltipStyle} />
                    {legend && (
                        <Legend
                            wrapperStyle={{
                                fontFamily: "Manrope",
                                fontSize: 12,
                                fontWeight: 700,
                            }}
                        />
                    )}
                </RadarChart>
            </ResponsiveContainer>
        );
    }

    return null;
};

export default ChartRenderer;
