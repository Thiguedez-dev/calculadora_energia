
"use client"

import * as React from "react"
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
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
    "#8884d8",
    "#82ca9d",
    "#ffc658",
];


export default function ConsumptionChart({ rooms }: ConsumptionChartProps) {
    const { data, chartConfig } = React.useMemo(() => {
        const chartConfig: ChartConfig = {};
        const data = rooms.map(room => {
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
            
            chartConfig[room.name] = { label: room.name };

            return {
                name: room.name,
                value: parseFloat(totalKwh.toFixed(2)),
                fill: COLORS[rooms.indexOf(room) % COLORS.length]
            };
        }).filter(d => d.value > 0);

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
                cursor={false}
                content={<ChartTooltipContent hideLabel nameKey="name" />}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
                labelLine={false}
                label={({
                    cx,
                    cy,
                    midAngle,
                    innerRadius,
                    outerRadius,
                    percent,
                    index,
                  }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    
                    return (
                        (percent * 100) > 5 ?
                        <text
                            x={x}
                            y={y}
                            fill="white"
                            textAnchor={x > cx ? "start" : "end"}
                            dominantBaseline="central"
                            className="text-xs font-bold"
                        >
                            {`${(percent * 100).toFixed(0)}%`}
                        </text>
                        : null
                    );
                }}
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
