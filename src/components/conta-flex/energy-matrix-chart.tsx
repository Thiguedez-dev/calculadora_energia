
"use client";

import * as React from "react";
import dynamic from 'next/dynamic';
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";

const data = [
    { name: "Petróleo e derivados", value: 34.0, color: "#B91C1C" },
    { name: "Derivados da cana-de-açúcar", value: 16.7, color: "#EA580C" },
    { name: "Hidráulica", value: 11.6, color: "#0284C7" },
    { name: "Gás natural", value: 9.6, color: "#22C55E" },
    { name: "Lenha e carvão vegetal", value: 8.5, color: "#65A30D" },
    { name: "Outras renováveis", value: 8.1, color: "#9333EA" },
    { name: "Eólica e solar", value: 5.1, color: "#FBBF24" },
    { name: "Carvão mineral", value: 4.5, color: "#44403C" },
    { name: "Nuclear", value: 1.3, color: "#3B82F6" },
    { name: "Outras não renováveis", value: 0.6, color: "#71717A" },
];

const chartConfig = data.reduce((acc, item) => {
    acc[item.name] = {
        label: `${item.name}: ${item.value.toFixed(1).replace('.', ',')}%`,
        color: item.color
    };
    return acc;
}, {} as ChartConfig);

const CustomLegend = ({ payload }: any) => (
  <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-2 text-sm">
    {payload.map((entry: any, index: number) => (
      <div key={`item-${index}`} className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
        <div className="flex-1">
          <span className="text-muted-foreground">{entry.payload.name}:</span>
          <span className="font-semibold ml-1">{String(entry.payload.value).replace('.', ',')}%</span>
        </div>
      </div>
    ))}
  </div>
);


function EnergyMatrixChartComponent() {
  
  return (
    <div className="flex flex-col items-center">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[515px] w-full">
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
                      outerRadius="80%"
                      labelLine={false}
                  >
                      {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                      ))}
                  </Pie>
              </PieChart>
          </ResponsiveContainer>
      </ChartContainer>
      <CustomLegend payload={data.map(item => ({...item, payload: item}))} />
    </div>
  );
}

const EnergyMatrixChart = dynamic(() => Promise.resolve(EnergyMatrixChartComponent), {
  ssr: false,
});

export default EnergyMatrixChart;




