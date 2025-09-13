
"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockData } from "@/lib/data";
import { DailyLog } from "@/lib/types";
import { formatHours, formatTime12 } from "@/lib/utils";
import {
  ArrowRight,
  LayoutDashboard,
  History,
  BarChart3,
  DollarSign,
  Clock,
  Briefcase,
} from "lucide-react";
import { WeeklyHoursChart } from "@/components/reports/weekly-hours-chart";
import { Skeleton } from "@/components/ui/skeleton";


export default function HomePage() {
  const [todayLog, setTodayLog] = useState<DailyLog | undefined>(undefined);
  const [recentLogs, setRecentLogs] = useState<DailyLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const logForToday = mockData.find((log) => log.date === today);
    setTodayLog(logForToday);

    const sortedLogs = [...mockData].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setRecentLogs(sortedLogs.slice(0, 7));
    setLoading(false);
  }, []);

  const lastWeekStats = useMemo(() => {
    const totalWorkingHours = recentLogs.reduce(
      (sum, log) => sum + log.workingHours,
      0
    );
    const totalTasks = recentLogs.reduce(
      (sum, log) => sum + log.tasks.length,
      0
    );
    return {
        totalWorkingHours,
        totalTasks
    }
  }, [recentLogs]);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome Back!</h1>
          <p className="text-muted-foreground">Here's a quick overview of your work.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Hours
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-8 w-24" /> : (
              <>
                <div className="text-2xl font-bold">
                  {formatHours(todayLog?.workingHours || 0)}
                </div>
                <p className="text-xs text-muted-foreground">
                  {todayLog ? `Clocked in at ${formatTime12(todayLog.clockIn)}` : "No log for today"}
                </p>
              </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Today's Tasks
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {loading ? <Skeleton className="h-8 w-12" /> : (
              <>
                <div className="text-2xl font-bold">{todayLog?.tasks.length || 0}</div>
                <p className="text-xs text-muted-foreground">tasks logged today</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-8 w-24" /> : (
              <>
                <div className="text-2xl font-bold">{formatHours(lastWeekStats.totalWorkingHours)}</div>
                <p className="text-xs text-muted-foreground">total in the last 7 days</p>
              </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Tasks</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {loading ? <Skeleton className="h-8 w-12" /> : (
                <>
                    <div className="text-2xl font-bold">{lastWeekStats.totalTasks}</div>
                    <p className="text-xs text-muted-foreground">completed in the last 7 days</p>
                </>
             )}
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
         <Card className="col-span-1 lg:col-span-2">
            <CardHeader>
                <CardTitle>Last 7 Days Activity</CardTitle>
                <CardDescription>An overview of your working hours.</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-[250px] w-full" /> : <WeeklyHoursChart data={recentLogs} />}
            </CardContent>
         </Card>
      </div>
      
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Shortcuts</CardTitle>
              <CardDescription>Quickly jump to any section of the app.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
               <Link href="/dashboard" passHref>
                <Button variant="outline" className="w-full justify-between">
                    <span>Log Today's Work</span>
                    <LayoutDashboard />
                </Button>
               </Link>
               <Link href="/history" passHref>
                 <Button variant="outline" className="w-full justify-between">
                    <span>View Full History</span>
                    <History />
                </Button>
               </Link>
                <Link href="/reports" passHref>
                 <Button variant="outline" className="w-full justify-between">
                    <span>Generate Reports</span>
                    <BarChart3 />
                </Button>
               </Link>
               <Link href="/salary" passHref>
                 <Button variant="outline" className="w-full justify-between">
                    <span>Calculate Salary</span>
                    <DollarSign />
                </Button>
               </Link>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your last few logged days.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <>
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </>
              ) : recentLogs.length > 0 ? (
                recentLogs.slice(0, 5).map(log => (
                    <div key={log.date} className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                            <p className="text-sm text-muted-foreground">{log.tasks.length} tasks - {formatHours(log.workingHours)}</p>
                        </div>
                         <Link href={`/history`} passHref>
                            <Button variant="ghost" size="sm">
                                View <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No recent activity to display.</p>
              )}
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
