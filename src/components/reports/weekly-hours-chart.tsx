
"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { DailyLog } from "@/lib/types"

const chartConfig = {
  workingHours: {
    label: "Working Hours",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export function WeeklyHoursChart({ data }: { data: DailyLog[] }) {
  const chartData = data.map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' }),
    workingHours: log.workingHours
  })).reverse();
  
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Bar
          dataKey="workingHours"
          fill="var(--color-workingHours)"
          radius={4}
        />
      </BarChart>
    </ChartContainer>
  )
}
