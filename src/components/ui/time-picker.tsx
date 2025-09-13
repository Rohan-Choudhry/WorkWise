
"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const hours12 = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, "0"));
const minutes = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));
const ampm = ["AM", "PM"];

export function TimePicker({ value, onChange, className }: TimePickerProps) {
  const [hour24, minute] = value.split(":").map(s => s || "00");

  const hour12 = React.useMemo(() => {
    const h = parseInt(hour24, 10);
    if (h === 0) return "12";
    if (h > 12) return (h - 12).toString().padStart(2, "0");
    return h.toString().padStart(2, "0");
  }, [hour24]);

  const period = React.useMemo(() => {
    const h = parseInt(hour24, 10);
    return h >= 12 ? "PM" : "AM";
  }, [hour24]);

  const handleHourChange = (newHour12: string) => {
    let newHour24 = parseInt(newHour12, 10);
    if (period === "PM" && newHour24 < 12) {
      newHour24 += 12;
    } else if (period === "AM" && newHour24 === 12) {
      newHour24 = 0;
    }
    onChange(`${newHour24.toString().padStart(2, "0")}:${minute}`);
  };

  const handleMinuteChange = (newMinute: string) => {
    onChange(`${hour24}:${newMinute}`);
  };
  
  const handlePeriodChange = (newPeriod: "AM" | "PM") => {
    let h24 = parseInt(hour24, 10);
    if(newPeriod === 'PM' && h24 < 12) {
        h24 += 12;
    } else if (newPeriod === 'AM' && h24 >= 12) {
        h24 -= 12;
    }
    onChange(`${h24.toString().padStart(2, "0")}:${minute}`);
  };


  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Select value={hour12} onValueChange={handleHourChange}>
        <SelectTrigger>
          <SelectValue placeholder="HH" />
        </SelectTrigger>
        <SelectContent>
          {hours12.map((h) => (
            <SelectItem key={h} value={h}>
              {h}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span>:</span>
      <Select value={minute} onValueChange={handleMinuteChange}>
        <SelectTrigger>
          <SelectValue placeholder="MM" />
        </SelectTrigger>
        <SelectContent>
          {minutes.map((m) => (
            <SelectItem key={m} value={m}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
       <Select value={period} onValueChange={handlePeriodChange}>
        <SelectTrigger className="w-[80px]">
          <SelectValue placeholder="AM/PM" />
        </SelectTrigger>
        <SelectContent>
          {ampm.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
