"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { DailyLog } from "@/lib/types"

const chartConfig = {
  overtime: {
    label: "Overtime (hours)",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export function OvertimeLineChart({ data }: { data: DailyLog[] }) {
  const chartData = data.map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    overtime: log.overtime
  }));

  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <LineChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 5,
          right: 30,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value, index) => {
            // Show every 3rd label to prevent clutter
            return index % 3 === 0 ? value : '';
          }}
        />
        <YAxis />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="overtime"
          type="monotone"
          stroke="var(--color-overtime)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  )
}
