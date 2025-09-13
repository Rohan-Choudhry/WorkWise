
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Clock } from "lucide-react";
import type { Task } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn, formatHours } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const initialTaskState: Task = {
  id: 0,
  name: "",
  startTime: "",
  endTime: "",
  hours: "0",
  outputLink: "",
  notes: "",
};

export default function DashboardPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [clockIn, setClockIn] = useState("10:00");
  const [clockOut, setClockOut] = useState("18:00");
  const [workingHours, setWorkingHours] = useState("8");
  const [tasks, setTasks] = useState<Task[]>([
    { ...initialTaskState, id: 1 },
  ]);
  const { toast } = useToast();

  const handleCalculateHours = () => {
    if (clockIn && clockOut) {
      const start = new Date(`1970-01-01T${clockIn}`);
      const end = new Date(`1970-01-01T${clockOut}`);
      const diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      if (diff > 0) {
        setWorkingHours(diff.toFixed(2));
      } else {
        setWorkingHours("0");
      }
    }
  };

  const handleAddTask = () => {
    setTasks([...tasks, { ...initialTaskState, id: Date.now() }]);
  };

  const handleRemoveTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleTaskChange = (
    id: number,
    field: keyof Task,
    value: string
  ) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, [field]: value } : task))
    );
  };
  
  const handleCalculateTaskHours = (id: number) => {
    const task = tasks.find(t => t.id === id);
    if(task && task.startTime && task.endTime) {
       const start = new Date(`1970-01-01T${task.startTime}`);
       const end = new Date(`1970-01-01T${task.endTime}`);
       const diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
       if(diff > 0) {
          handleTaskChange(id, 'hours', diff.toFixed(2));
       } else {
          handleTaskChange(id, 'hours', '0');
       }
    }
  };

  const handleSaveLog = () => {
    toast({
      title: "Log Saved!",
      description: "Your daily log has been successfully saved.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Daily Log</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance & Working Hours</CardTitle>
          <CardDescription>
            Log your daily attendance and time for {date ? format(date, "PPP") : 'today'}.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="attendance-status">Attendance Status</Label>
              <Select defaultValue="present">
                <SelectTrigger id="attendance-status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="present">Present</SelectItem>
                  <SelectItem value="absent">Absent</SelectItem>
                  <SelectItem value="leave">Leave</SelectItem>
                  <SelectItem value="late">Late</SelectItem>
                  <SelectItem value="off">Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="clock-in">Clock-in</Label>
              <Input
                id="clock-in"
                type="time"
                value={clockIn}
                onChange={(e) => setClockIn(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clock-out">Clock-out</Label>
              <Input
                id="clock-out"
                type="time"
                value={clockOut}
                onChange={(e) => setClockOut(e.target.value)}
              />
            </div>
            <div className="space-y-2 md:col-span-3">
              <Label htmlFor="working-hours">Daily Working Hours</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="working-hours"
                  type="number"
                  placeholder="e.g. 8"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                />
                 <span className="text-sm text-muted-foreground whitespace-nowrap">
                  = {formatHours(parseFloat(workingHours))}
                </span>
              </div>
            </div>
            <div className="space-y-2 self-end">
              <Button onClick={handleCalculateHours} className="w-full" variant="secondary">
                <Clock className="mr-2" />
                Auto-calculate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Task Tracking</CardTitle>
          <CardDescription>Log the tasks you've worked on today.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {tasks.map((task, index) => (
            <div key={task.id}>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2 md:col-span-3">
                  <Label htmlFor={`task-name-${task.id}`}>Task Name</Label>
                  <Input
                    id={`task-name-${task.id}`}
                    placeholder="e.g., Design new dashboard"
                    value={task.name}
                    onChange={(e) => handleTaskChange(task.id, 'name', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`task-start-time-${task.id}`}>Start Time</Label>
                  <Input id={`task-start-time-${task.id}`} type="time" value={task.startTime} onChange={e => handleTaskChange(task.id, 'startTime', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`task-end-time-${task.id}`}>End Time</Label>
                  <Input id={`task-end-time-${task.id}`} type="time" value={task.endTime} onChange={e => handleTaskChange(task.id, 'endTime', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`task-hours-${task.id}`}>Task Hours</Label>
                   <div className="flex items-center gap-2">
                    <Input id={`task-hours-${task.id}`} type="number" placeholder="e.g. 2.5" value={task.hours} onChange={e => handleTaskChange(task.id, 'hours', e.target.value)} />
                    <Button variant="ghost" size="icon" onClick={() => handleCalculateTaskHours(task.id)} aria-label="Calculate task hours">
                      <Clock className="h-4 w-4" />
                    </Button>
                     <span className="text-sm text-muted-foreground whitespace-nowrap">
                      = {formatHours(parseFloat(task.hours))}
                    </span>
                  </div>
                </div>
                <div className="space-y-2 md:col-span-3">
                  <Label htmlFor={`task-output-link-${task.id}`}>Output Link</Label>
                  <Input id={`task-output-link-${task.id}`} placeholder="https://file-or-video-link.com" value={task.outputLink} onChange={e => handleTaskChange(task.id, 'outputLink', e.target.value)} />
                </div>
                <div className="space-y-2 md:col-span-3">
                  <Label htmlFor={`task-notes-${task.id}`}>Notes / Description</Label>
                  <Textarea id={`task-notes-${task.id}`} placeholder="Add any relevant notes..." value={task.notes} onChange={e => handleTaskChange(task.id, 'notes', e.target.value)} />
                </div>
                <div className="md:col-span-3 flex justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveTask(task.id)}
                    disabled={tasks.length <= 1}
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Remove Task</span>
                  </Button>
                </div>
              </div>
              {index < tasks.length - 1 && <Separator className="mt-6" />}
            </div>
          ))}
          <div className="flex justify-between items-center pt-4">
            <Button variant="outline" onClick={handleAddTask}>
              <Plus className="mr-2" />
              Add Another Task
            </Button>
             <Button onClick={handleSaveLog} size="lg">
              Save Daily Log
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
