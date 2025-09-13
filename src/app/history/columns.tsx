
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { DailyLog } from "@/lib/types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatHours } from "@/lib/utils";

export const columns: ColumnDef<DailyLog>[] = [
  {
    accessorKey: "date",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"));
      return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
    },
  },
  {
    accessorKey: "attendance",
    header: "Attendance",
    cell: ({ row }) => {
      const status = row.getValue("attendance") as string;
      const variant =
        status === "present"
          ? "default"
          : status === "late"
          ? "secondary"
          : "destructive";
      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    accessorKey: "workingHours",
    header: "Working Hours",
    cell: ({ row }) => {
      const hours = parseFloat(row.getValue("workingHours"));
      return formatHours(hours);
    },
  },
  {
    accessorKey: "overtime",
    header: "Overtime",
    cell: ({ row }) => {
      const hours = parseFloat(row.getValue("overtime"));
      return formatHours(hours);
    },
  },
  {
    accessorKey: "tasks",
    header: "Tasks",
    cell: ({ row }) => {
      const tasks = row.getValue("tasks") as any[];
      return <span>{tasks.length}</span>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const log = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(log.date)}
            >
              Copy Log Date
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View/Edit Details</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Delete Log
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
