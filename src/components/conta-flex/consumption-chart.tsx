
"use client"

import * as React from "react"
import dynamic from 'next/dynamic';
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Room } from "@/app/page";

interface ConsumptionChartProps {
    rooms: Room[];
}

const COLORS = [
    '#3b82f6', // blue-500
    '#8b5cf6', // violet-500
    '#ec4899', // pink-500
    '#f59e0b', // amber-500
    '#6366f1', // indigo-500
    '#22c55e', // green-500
    '#ef4444', // red-500
    '#f97316', // orange-500
];


function ConsumptionChartComponent({ rooms }: ConsumptionChartProps) {
    const { data, chartConfig } = React.useMemo(() => {
        const chartConfig: ChartConfig = {};
        const data = rooms.map((room, index) => {
            const totalKwh = room.appliances
                .filter(app => app.selected)
                .reduce((total, app) => {
                    const power = parseFloat(app.power.replace(',', '.'));
                    const hours = parseFloat(app.hoursPerDay.replace(',', '.'));
                    const days = parseFloat(app.daysPerMonth.replace(',', '.'));
                    if (!isNaN(power) && !isNaN(hours) && !isNaN(days)) {
                        return total + (power * hours * days) / 1000;
                    }
                    return total;
                }, 0);
            
            const color = COLORS[index % COLORS.length];
            chartConfig[room.name] = { 
              label: room.name,
              color: color
            };

            return {
                name: room.name,
                value: parseFloat(totalKwh.toFixed(2)),
                fill: color
            };
        }).filter(d => d.value > 0)
        .sort((a, b) => a.value - b.value);

        return { data, chartConfig };
    }, [rooms]);

    const totalConsumption = React.useMemo(() => {
        return data.reduce((acc, curr) => acc + curr.value, 0)
    }, [data])


  if (totalConsumption === 0) {
    return null;
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Consumo por Cômodo</CardTitle>
        <CardDescription>Distribuição do consumo de energia</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                cursor={true}
                content={<ChartTooltipContent 
                    hideLabel 
                    nameKey="name"
                    formatter={(value, name) => (
                        <div className="flex flex-col">
                            <span className="font-bold">{name}</span>
                            <span>{value.toLocaleString('pt-BR')} kWh</span>
                        </div>
                    )}
                />}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={2}
                labelLine={false}
              >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const ConsumptionChart = dynamic(() => Promise.resolve(ConsumptionChartComponent), {
  ssr: false,
});

export default ConsumptionChart;
