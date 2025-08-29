
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Room } from "@/app/page";

interface ConsumptionBarChartProps {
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

export default function ConsumptionBarChart({ rooms }: ConsumptionBarChartProps) {
    const { data, chartConfig } = React.useMemo(() => {
        const chartConfig: ChartConfig = {
            kwh: {
                label: "kWh",
                color: "#61CBE8",
            }
        };

        const chartData = rooms.map((room) => {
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
            
            return {
                room: room.name,
                kwh: parseFloat(totalKwh.toFixed(2)),
            };
        }).filter(d => d.kwh > 0)
        .sort((a, b) => b.kwh - a.kwh);

        return { data: chartData, chartConfig };
    }, [rooms]);

    if (!data.length) {
        return null;
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Consumo por Cômodo</CardTitle>
        <CardDescription>Comparativo de consumo em kWh</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data} layout="vertical" margin={{ left: 10, right: 30 }}>
                    <CartesianGrid horizontal={false} />
                    <YAxis 
                        dataKey="room" 
                        type="category" 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={10}
                        width={80}
                        fontSize={12}
                    />
                    <XAxis dataKey="kwh" type="number" hide />
                    <Tooltip 
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        content={<ChartTooltipContent 
                            formatter={(value) => `${value.toLocaleString('pt-BR')} kWh`}
                            hideLabel
                        />} 
                    />
                    <Bar dataKey="kwh" fill="var(--color-kwh)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
