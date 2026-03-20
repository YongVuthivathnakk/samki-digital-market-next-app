"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const data = [
  { date: "2025-01-01", m: "Jan", v: 60 },
  { date: "2025-02-01", m: "Feb", v: 52 },
  { date: "2025-03-01", m: "Mar", v: 66 },
  { date: "2025-04-01", m: "Apr", v: 58 },
  { date: "2025-05-01", m: "May", v: 70 },
  { date: "2025-06-01", m: "Jun", v: 60 },
  { date: "2025-07-01", m: "Jul", v: 74 },
  { date: "2025-08-01", m: "Aug", v: 50 },
  { date: "2025-09-01", m: "Sep", v: 78 },
  { date: "2025-10-01", m: "Oct", v: 62 },
  { date: "2025-11-01", m: "Nov", v: 80 },
  { date: "2025-12-01", m: "Dec", v: 92 },
];

export default function SalesAreaCard() {
  const [selectedDate, setSelectedDate] = useState("");

  const filteredData = selectedDate
    ? data.filter((d) => d.date === selectedDate)
    : data;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Sales Statistic</div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-sm"
        />
      </div>

      <div className="mt-4 h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="m" />
            <YAxis tickFormatter={(value) => `${value}K`} />
            <Tooltip formatter={(value) => `${value}K`} />

            <Area
              type="monotone"
              dataKey="v"
              stroke="#16a34a"
              fill="#bbf7d0"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}