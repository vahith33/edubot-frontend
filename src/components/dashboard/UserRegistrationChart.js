"use client";

import { useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const monthlyData = {
    "12 months": [
        { name: "JAN", teacher: 150000, university: 80000, admin: 20000 },
        { name: "FEB", teacher: 400000, university: 200000, admin: 50000 },
        { name: "MAR", teacher: 1200000, university: 600000, admin: 100000 },
        { name: "APR", teacher: 800000, university: 300000, admin: 70000 },
        { name: "MAY", teacher: 300000, university: 150000, admin: 30000 },
        { name: "JUN", teacher: 200000, university: 100000, admin: 20000 },
        { name: "JUL", teacher: 100000, university: 50000, admin: 15000 },
        { name: "AUG", teacher: 250000, university: 120000, admin: 40000 },
        { name: "SEP", teacher: 500000, university: 280000, admin: 60000 },
        { name: "OCT", teacher: 900000, university: 500000, admin: 90000 },
        { name: "NOV", teacher: 1100000, university: 700000, admin: 120000 },
        { name: "DEC", teacher: 700000, university: 450000, admin: 80000 },
    ],
    "30 days": [
        { name: "W1", teacher: 300000, university: 150000, admin: 40000 },
        { name: "W2", teacher: 500000, university: 250000, admin: 60000 },
        { name: "W3", teacher: 400000, university: 200000, admin: 50000 },
        { name: "W4", teacher: 600000, university: 350000, admin: 70000 },
    ],
    "7 days": [
        { name: "Mon", teacher: 120000, university: 60000, admin: 15000 },
        { name: "Tue", teacher: 180000, university: 90000, admin: 25000 },
        { name: "Wed", teacher: 150000, university: 80000, admin: 20000 },
        { name: "Thu", teacher: 200000, university: 110000, admin: 30000 },
        { name: "Fri", teacher: 170000, university: 85000, admin: 22000 },
        { name: "Sat", teacher: 100000, university: 50000, admin: 12000 },
        { name: "Sun", teacher: 80000, university: 40000, admin: 10000 },
    ],
};

const periods = ["7 days", "30 days", "12 months"];

const formatYAxis = (value) => {
    if (value >= 1000000) return `${value / 1000000}M`;
    if (value >= 1000) return `${value / 1000}k`;
    return value;
};

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-xl shadow-xl border border-gray-100">
                <p className="text-sm font-semibold text-text-dark mb-2">
                    {label}
                </p>
                {payload.map((entry, index) => (
                    <p
                        key={index}
                        className="text-xs"
                        style={{ color: entry.stroke }}
                    >
                        {entry.name}: {entry.value.toLocaleString()}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function UserRegistrationChart() {
    const [activePeriod, setActivePeriod] = useState("12 months");

    return (
        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div>
                    <p className="text-xs text-text-gray uppercase tracking-wider">
                        Statistics
                    </p>
                    <h3 className="text-lg font-bold text-text-dark">
                        User registration
                    </h3>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                        <span className="text-xs text-text-gray">Teacher</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                        <span className="text-xs text-text-gray">
                            University
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                        <span className="text-xs text-text-gray">Admin</span>
                    </div>
                </div>

                {/* Period Toggle */}
                <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100">
                    {periods.map((period) => (
                        <button
                            key={period}
                            onClick={() => setActivePeriod(period)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                                activePeriod === period
                                    ? "bg-text-dark text-white shadow-sm"
                                    : "text-text-gray hover:text-text-dark"
                            }`}
                        >
                            {period}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chart */}
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={monthlyData[activePeriod]}
                        margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#F3F4F6"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="name"
                            tick={{ fontSize: 12, fill: "#9CA3AF" }}
                            axisLine={{ stroke: "#E5E7EB" }}
                            tickLine={false}
                        />
                        <YAxis
                            tickFormatter={formatYAxis}
                            tick={{ fontSize: 12, fill: "#9CA3AF" }}
                            axisLine={false}
                            tickLine={false}
                            width={45}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line
                            type="monotone"
                            dataKey="teacher"
                            name="Teacher"
                            stroke="#4F46E5"
                            strokeWidth={2.5}
                            strokeDasharray="8 4"
                            dot={false}
                            activeDot={{
                                r: 5,
                                fill: "#4F46E5",
                                stroke: "#fff",
                                strokeWidth: 2,
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="university"
                            name="University"
                            stroke="#F87171"
                            strokeWidth={2.5}
                            strokeDasharray="8 4"
                            dot={false}
                            activeDot={{
                                r: 5,
                                fill: "#F87171",
                                stroke: "#fff",
                                strokeWidth: 2,
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="admin"
                            name="Admin"
                            stroke="#22C55E"
                            strokeWidth={2.5}
                            strokeDasharray="8 4"
                            dot={false}
                            activeDot={{
                                r: 5,
                                fill: "#22C55E",
                                stroke: "#fff",
                                strokeWidth: 2,
                            }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
