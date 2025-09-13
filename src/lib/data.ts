import type { DailyLog, AttendanceStatus } from "./types";

const generateRandomTime = () => {
  const hour = Math.floor(Math.random() * 8) + 9; // 9 to 16
  const minute = Math.floor(Math.random() * 60);
  return `${hour.toString().padStart(2, "0")}:${minute
    .toString()
    .padStart(2, "0")}`;
};

const generateRandomHours = (min: number, max: number) => {
    return (Math.random() * (max - min) + min);
}

const generateMockTasks = (numTasks: number) => {
    let tasks = [];
    for(let i=0; i < numTasks; i++) {
        tasks.push({
            id: i,
            name: `Completed feature #${Math.floor(Math.random() * 100)}`,
            startTime: generateRandomTime(),
            endTime: generateRandomTime(),
            hours: generateRandomHours(1, 3).toFixed(2),
            outputLink: "https://example.com/task-output",
            notes: "This is a sample task note."
        })
    }
    return tasks;
}

const generateMockLog = (date: Date): DailyLog => {
  const attendanceStatus: AttendanceStatus[] = [
    "present",
    "present",
    "present",
    "present",
    "late",
    "leave",
    "absent",
    "off",
  ];
  const attendance =
    attendanceStatus[Math.floor(Math.random() * attendanceStatus.length)];

  if (attendance === "off" || attendance === "absent" || attendance === "leave") {
      return {
          date: date.toISOString().split("T")[0],
          attendance: attendance,
          clockIn: "",
          clockOut: "",
          workingHours: 0,
          overtime: 0,
          tasks: []
      }
  }

  const workingHours = generateRandomHours(6, 10);
  const overtime = workingHours > 8 ? workingHours - 8 : 0;

  return {
    date: date.toISOString().split("T")[0],
    attendance: attendance,
    clockIn: "09:00",
    clockOut: "17:00",
    workingHours: parseFloat(workingHours.toFixed(2)),
    overtime: parseFloat(overtime.toFixed(2)),
    tasks: generateMockTasks(Math.floor(Math.random() * 3) + 1),
  };
};

const generateMonthData = (year: number, month: number) => {
  const date = new Date(year, month - 1, 1);
  const logs: DailyLog[] = [];
  while (date.getMonth() === month - 1) {
    logs.push(generateMockLog(new Date(date)));
    date.setDate(date.getDate() + 1);
  }
  return logs;
};

export const mockData: DailyLog[] = [
    ...generateMonthData(new Date().getFullYear(), new Date().getMonth() + 1),
    ...generateMonthData(new Date().getFullYear(), new Date().getMonth()),
    ...generateMonthData(new Date().getFullYear(), new Date().getMonth() - 1),
];
