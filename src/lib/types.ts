export type AttendanceStatus = "present" | "absent" | "leave" | "late" | "off";

export interface Task {
  id: number;
  name: string;
  startTime: string;
  endTime: string;
  hours: string;
  outputLink: string;
  notes: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  attendance: AttendanceStatus;
  clockIn: string; // HH:MM
  clockOut: string; // HH:MM
  workingHours: number;
  overtime: number;
  tasks: Task[];
}
