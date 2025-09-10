
"use client"

import * as React from "react"
import dynamic from 'next/dynamic';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, LabelList } from "recharts"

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

function ConsumptionBarChartComponent({ rooms }: ConsumptionBarChartProps) {
    const { data, chartConfig } = React.useMemo(() => {
        const chartConfig: ChartConfig = {
            kwh: {
                label: "kWh",
                color: "hsl(var(--primary))",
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
        .sort((a, b) => a.kwh - b.kwh);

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
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                    layout="vertical"
                    data={data}
                    margin={{ top: 5, right: 40, left: 10, bottom: 5 }}
                >
                    <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                    <XAxis 
                        type="number"
                        hide
                    />
                    <YAxis 
                        dataKey="room" 
                        type="category" 
                        tickLine={false} 
                        axisLine={false} 
                        tickMargin={10}
                        width={80}
                        fontSize={12}
                    />
                    <Tooltip 
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        content={<ChartTooltipContent 
                            formatter={(value) => `${value.toLocaleString('pt-BR')} kWh`}
                            labelFormatter={(label) => data.find(d => d.room === label)?.room}
                        />} 
                    />
                    <Bar dataKey="kwh" fill="var(--color-kwh)" radius={5} >
                         <LabelList 
                            dataKey="kwh" 
                            position="right" 
                            offset={8}
                            className="fill-foreground"
                            fontSize={12}
                            formatter={(value: number) => value.toLocaleString('pt-BR')}
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

const ConsumptionBarChart = dynamic(() => Promise.resolve(ConsumptionBarChartComponent), {
  ssr: false,
});

export default ConsumptionBarChart;
