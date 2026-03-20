import { TrendingUp, Users, ClipboardList, Boxes } from "lucide-react";

const stats = [
  { title: "Total Sales", value: "$100.4K", icon: TrendingUp, bg: "bg-violet-50" },
  { title: "Total Customers", value: "20.4K", icon: Users, bg: "bg-sky-50" },
  { title: "Total Products", value: "2.4K", icon: ClipboardList, bg: "bg-orange-50" },
  { title: "Total Orders", value: "1.6K", icon: Boxes, bg: "bg-emerald-50" },
];

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div key={s.title} className={`rounded-2xl ${s.bg} p-5 border border-slate-100`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-slate-600">{s.title}</div>
              <div className="mt-2 text-2xl font-semibold">{s.value}</div>
            </div>
            <div className="h-10 w-10 rounded-xl bg-white/70 border border-slate-200 grid place-items-center">
              <s.icon className="h-5 w-5 text-slate-700" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}