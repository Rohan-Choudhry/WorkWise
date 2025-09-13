import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatHours(hours: number): string {
  if (isNaN(hours) || hours < 0) {
    return "0h 0m";
  }
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${m}m`;
}

export function formatTime12(time24: string): string {
  if (!time24 || !time24.includes(':')) {
    return "";
  }
  const [hours, minutes] = time24.split(':');
  const h = parseInt(hours, 10);
  const period = h >= 12 ? 'PM' : 'AM';
  let hour12 = h % 12;
  if (hour12 === 0) {
    hour12 = 12;
  }
  return `${hour12.toString().padStart(2, '0')}:${minutes} ${period}`;
}
