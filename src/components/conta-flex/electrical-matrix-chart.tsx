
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
    { name: "Hidráulica", value: 55.3, color: "#0ea5e9" },
    { name: "Eólica", value: 14.1, color: "#a7f3d0" },
    { name: "Solar", value: 9.3, color: "#fde047" },
    { name: "Gás Natural", value: 6.3, color: "#fca5a5" },
    { name: "Bagaço de cana", value: 4.9, color: "#86efac" },
    { name: "Lixívia ou Licor negro", value: 2.3, color: "#d9f99d" },
    { name: "Nuclear", value: 2.1, color: "#22d3ee" },
    { name: "Importação líquida", value: 1.5, color: "#a5b4fc" },
    { name: "Outras não renováveis", value: 1.5, color: "#71717a" },
    { name: "Carvão", value: 1.3, color: "#44403C" },
    { name: "Outras renováveis", value: 0.9, color: "#9333EA" },
    { name: "Óleo diesel", value: 0.6, color: "#B91C1C" },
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


function ElectricalMatrixChartComponent() {
  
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

const ElectricalMatrixChart = dynamic(() => Promise.resolve(ElectricalMatrixChartComponent), {
  ssr: false,
});

export default ElectricalMatrixChart;
