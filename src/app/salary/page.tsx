
"use client";

import { useState, useMemo } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockData } from "@/lib/data";
import { Clock } from "lucide-react";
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

const HOURS_IN_DAY = 8;

export default function SalaryPage() {
  const [selectedYear, setSelectedYear] = useState(years[0]);
  const [selectedMonth, setSelectedMonth] = useState(
    (new Date().getMonth() + 1).toString()
  );
  const [monthlySalary, setMonthlySalary] = useState("150000");
  const [overtimeMultiplier, setOvertimeMultiplier] = useState("1");

  const filteredData = useMemo(() => {
    return mockData.filter((log) => {
      const logDate = new Date(log.date);
      return (
        logDate.getFullYear().toString() === selectedYear &&
        (logDate.getMonth() + 1).toString() === selectedMonth
      );
    });
  }, [selectedYear, selectedMonth]);

  const salaryData = useMemo(() => {
    const salary = parseFloat(monthlySalary);
    const multiplier = parseFloat(overtimeMultiplier);
    
    const presentDays = filteredData.filter(log => log.attendance === 'present' || log.attendance === 'late').length;

    if (isNaN(salary) || salary <= 0 || presentDays === 0 || isNaN(multiplier)) {
      return {
        hourlyRate: 0,
        totalWorkingHours: 0,
        totalOvertimeHours: 0,
        regularPay: 0,
        overtimePay: 0,
        totalPay: 0,
        presentDays: presentDays,
      };
    }

    const hourlyRate = salary / (presentDays * HOURS_IN_DAY);
    const totalWorkingHours = filteredData.reduce(
      (sum, log) => sum + log.workingHours,
      0
    );
    const totalOvertimeHours = filteredData.reduce(
      (sum, log) => sum + log.overtime,
      0
    );
    const regularHours = totalWorkingHours - totalOvertimeHours;

    const regularPay = regularHours * hourlyRate;
    const overtimePay = totalOvertimeHours * hourlyRate * multiplier;
    const totalPay = regularPay + overtimePay;

    return {
      hourlyRate,
      totalWorkingHours: totalWorkingHours,
      totalOvertimeHours: totalOvertimeHours,
      regularPay: regularPay.toFixed(2),
      overtimePay: overtimePay.toFixed(2),
      totalPay: totalPay.toFixed(2),
      presentDays: presentDays,
    };
  }, [filteredData, monthlySalary, overtimeMultiplier]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <h1 className="text-3xl font-bold tracking-tight">Salary Calculator</h1>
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
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Salary Configuration</CardTitle>
          <CardDescription>
            Enter your monthly salary to calculate your earnings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="monthly-salary">Monthly Salary (PKR)</Label>
              <Input
                id="monthly-salary"
                type="number"
                placeholder="e.g. 150000"
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="overtime-multiplier">Overtime Multiplier</Label>
              <Input
                id="overtime-multiplier"
                type="number"
                step="0.5"
                placeholder="e.g. 1.5"
                value={overtimeMultiplier}
                onChange={(e) => setOvertimeMultiplier(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Hourly Rate</Label>
              <div className="text-2xl font-bold">
                PKR {salaryData.hourlyRate.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">
                Calculated based on {salaryData.presentDays} working days this month.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>
            Monthly Earnings for{" "}
            {months.find((m) => m.value === selectedMonth)?.label} {selectedYear}
          </CardTitle>
          <CardDescription>
            This calculation is based on your logged hours for the selected period.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Pay
                </CardTitle>
                <span className="text-sm text-muted-foreground">PKR</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">PKR {salaryData.totalPay}</div>
                <p className="text-xs text-muted-foreground">
                  Regular pay + Overtime pay
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Regular Pay
                </CardTitle>
                <span className="text-sm text-muted-foreground">PKR</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">PKR {salaryData.regularPay}</div>
                <p className="text-xs text-muted-foreground">
                  Based on standard working hours.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Overtime Pay ({overtimeMultiplier}x)
                </CardTitle>
                <span className="text-sm text-muted-foreground">PKR</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">PKR {salaryData.overtimePay}</div>
                 <p className="text-xs text-muted-foreground">
                  For {formatHours(salaryData.totalOvertimeHours)} of overtime
                </p>
              </CardContent>
            </Card>
             <Card className="sm:col-span-2 lg:col-span-3">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Hours Logged
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                 <div className="text-2xl font-bold">{formatHours(salaryData.totalWorkingHours)}</div>
                 <p className="text-xs text-muted-foreground">
                  Across all logged days in the selected month.
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
