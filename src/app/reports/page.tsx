
"use client";

import { useState, useMemo, useTransition } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockData } from "@/lib/data";
import type { DailyLog } from "@/lib/types";
import { AttendancePieChart } from "@/components/reports/attendance-pie-chart";
import { WorkingHoursBarChart } from "@/components/reports/working-hours-bar-chart";
import { OvertimeLineChart } from "@/components/reports/overtime-line-chart";
import { Download, Users, Clock, Briefcase } from "lucide-react";
import { generateSummaryAction } from "./actions";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { formatHours } from "@/lib/utils";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => (currentYear - i).toString());
const months = [
  { value: "1", label: "January" },
  { value: "2", label: "February" },
  { value: "3", label: "March" },
  { value: "4", label: "April" },
  { value: "5", label: "May" },
  { value: "6", label: "June" },
  { value: "7", label: "July" },
  { value: "8", label: "August" },
  { value: "9", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

export default function ReportsPage() {
  const { toast } = useToast();
  const [selectedYear, setSelectedYear] = useState(years[0]);
  const [selectedMonth, setSelectedMonth] = useState(
    (new Date().getMonth() + 1).toString()
  );

  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);

  const filteredData = useMemo(() => {
    return mockData.filter((log) => {
      const logDate = new Date(log.date);
      return (
        logDate.getFullYear().toString() === selectedYear &&
        (logDate.getMonth() + 1).toString() === selectedMonth
      );
    });
  }, [selectedYear, selectedMonth]);

  const stats = useMemo(() => {
    const totalDays = filteredData.length;
    const attendance = filteredData.reduce(
      (acc, log) => {
        acc[log.attendance] = (acc[log.attendance] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );
    const totalWorkingHours = filteredData.reduce(
      (sum, log) => sum + log.workingHours,
      0
    );
    const totalOvertime = filteredData.reduce(
      (sum, log) => sum + log.overtime,
      0
    );
    const totalTasks = filteredData.reduce(
      (sum, log) => sum + log.tasks.length,
      0
    );

    return {
      totalDays,
      attendance,
      totalWorkingHours,
      totalOvertime,
      totalTasks,
    };
  }, [filteredData]);

  const handleGenerateSummary = () => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("month", months.find(m => m.value === selectedMonth)?.label || "");
      formData.append("year", selectedYear);
      formData.append("attendanceSummary", `${stats.attendance.present || 0} present days out of ${stats.totalDays}`);
      formData.append("workingHoursSummary", `${formatHours(stats.totalWorkingHours)} total hours`);
      formData.append("taskCompletionRatio", (stats.totalTasks / (stats.attendance.present || 1)).toFixed(2));
      
      const result = await generateSummaryAction(formData);
      
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
        setSummary(null);
      } else {
        setSummary(result.summary || null);
      }
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <h1 className="text-3xl font-bold tracking-tight">Monthly Report</h1>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select Month" />
            </SelectTrigger>
            <SelectContent>
              {months.map((month) => (
                <SelectItem key={month.value} value={month.value}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-full sm:w-[120px]">
              <SelectValue placeholder="Select Year" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" className="w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Days</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalDays}</div>
            <p className="text-xs text-muted-foreground">in selected month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Working Hours
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatHours(stats.totalWorkingHours)}</div>
            <p className="text-xs text-muted-foreground">Includes overtime</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Overtime</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatHours(stats.totalOvertime)}</div>
            <p className="text-xs text-muted-foreground">Hours above 8h/day</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTasks}</div>
            <p className="text-xs text-muted-foreground">Across all working days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-5">
          <CardHeader>
            <CardTitle>Daily Working Hours</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <WorkingHoursBarChart data={filteredData} />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Attendance Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendancePieChart data={stats.attendance} />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-7">
          <CardHeader>
            <CardTitle>Overtime Trend</CardTitle>
            <CardDescription>
              Daily overtime hours throughout the month.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OvertimeLineChart data={filteredData} />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-7">
          <CardHeader>
            <CardTitle>Automated Report Summary</CardTitle>
            <CardDescription>
              An AI-generated summary of this month's performance.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Button onClick={handleGenerateSummary} disabled={isPending} className="bg-accent hover:bg-accent/90">
                {isPending ? "Generating..." : "Generate Summary"}
              </Button>
            {isPending && (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            )}
            {summary && !isPending && (
              <p className="text-sm text-muted-foreground">{summary}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
