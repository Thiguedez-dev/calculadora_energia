
"use client";

import * as React from "react";
import dynamic from 'next/dynamic';
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip, Legend, LabelList } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const data = [
    { name: "Petróleo e derivados", value: 34.0, color: "#B91C1C" }, // red-800
    { name: "Derivados da cana-de-açúcar", value: 16.7, color: "#EA580C" }, // orange-600
    { name: "Hidráulica", value: 11.6, color: "#0284C7" }, // sky-600
    { name: "Gás natural", value: 9.6, color: "#22C55E" }, // green-500
    { name: "Lenha e carvão vegetal", value: 8.5, color: "#65A30D" }, // lime-600
    { name: "Outras renováveis", value: 8.1, color: "#9333EA" }, // purple-600
    { name: "Eólica e solar", value: 5.1, color: "#FBBF24" }, // amber-400
    { name: "Carvão mineral", value: 4.5, color: "#44403C" }, // stone-700
    { name: "Nuclear", value: 1.3, color: "#3B82F6" }, // blue-500
    { name: "Outras não renováveis", value: 0.6, color: "#71717A" }, // zinc-500
];

const chartConfig = data.reduce((acc, item) => {
    acc[item.name] = {
        label: `${item.name}: ${item.value.toFixed(1).replace('.', ',')}%`,
        color: item.color
    };
    return acc;
}, {} as ChartConfig);


function EnergyMatrixChartComponent() {
  
  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Tooltip
                    cursor={true}
                    content={<ChartTooltipContent
                        formatter={(value, name) => (
                            <div className="flex flex-col">
                                <span className="font-bold">{name}</span>
                                <span>{String(value).replace('.', ',')}%</span>
                            </div>
                        )}
                    />}
                />
                <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={180}
                    labelLine={false}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                    ))}
                     <LabelList
                        dataKey="name"
                        position="inside"
                        fill="#fff"
                        stroke="none"
                        className="text-xs font-medium"
                        formatter={(value: string, entry: any) => {
                           const percent = entry.payload.value;
                           if (percent < 4) return ''; // Hide label for very small slices
                           return `${value} (${percent.toFixed(1).replace('.', ',')}%)`;
                        }}
                    />
                </Pie>
            </PieChart>
        </ResponsiveContainer>
    </ChartContainer>
  );
}

const EnergyMatrixChart = dynamic(() => Promise.resolve(EnergyMatrixChartComponent), {
  ssr: false,
});

export default EnergyMatrixChart;
