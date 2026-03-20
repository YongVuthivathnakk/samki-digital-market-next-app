"use client";

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Delivered", value: 42, color: "#16a34a" },
  { name: "Returned", value: 18, color: "#dc2626" },
  { name: "On Delivery", value: 28, color: "#06b6d4" },
  { name: "Canceled", value: 12, color: "#eab308" },
];

export default function ShipmentDonutCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Shipment Status</div>
        <span className="rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-sm text-slate-600">
          Today
        </span>
      </div>

      <div className="mt-4 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip />
            <Pie data={data} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={2}>
              {data.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm mt-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2 text-slate-600">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
            {d.name}
          </div>
        ))}
      </div>
    </div>
  );
}