"use client"

import { TrendingUp } from "lucide-react"
import { Pie, PieChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { useMemo } from "react"

const chartConfig = {
  present: {
    label: "Present",
    color: "hsl(var(--chart-1))",
  },
  absent: {
    label: "Absent",
    color: "hsl(var(--chart-2))",
  },
  late: {
    label: "Late",
    color: "hsl(var(--chart-3))",
  },
  leave: {
    label: "Leave",
    color: "hsl(var(--chart-4))",
  },
  off: {
    label: "Off",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig

export function AttendancePieChart({ data }: { data: Record<string, number> }) {
  const chartData = useMemo(() => {
    return Object.keys(chartConfig).map(key => ({
      status: key,
      days: data[key] || 0,
      fill: `var(--color-${key})`
    }))
  }, [data]);

  const totalDays = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.days, 0)
  }, [chartData]);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-[250px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="days"
          nameKey="status"
          innerRadius={60}
          strokeWidth={5}
        />
      </PieChart>
    </ChartContainer>
  )
}
