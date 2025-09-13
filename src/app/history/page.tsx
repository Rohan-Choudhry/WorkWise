
"use client";

import { useState } from "react";
import { mockData } from "@/lib/data";
import { columns } from "./columns";
import { DataTable } from "./data-table";

export default function HistoryPage() {
  const [data, setData] = useState(mockData);

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
