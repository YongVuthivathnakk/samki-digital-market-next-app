const items = [
  { label: "Jeans", value: 81.2, bar: "bg-indigo-500" },
  { label: "Shirt", value: 70.2, bar: "bg-rose-500" },
  { label: "Top", value: 55.2, bar: "bg-amber-500" },
  { label: "Pant", value: 45.2, bar: "bg-emerald-500" },
  { label: "Hat", value: 32.5, bar: "bg-sky-500" },
];

export default function SalesOverviewCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="text-lg font-semibold">Sales OverView</div>

      <div className="mt-4">
        <div className="text-sm text-slate-500">Total Sales</div>
        <div className="mt-1 flex items-center gap-3">
          <div className="text-2xl font-semibold">9824</div>
          <div className="text-xs rounded-full bg-emerald-50 border border-emerald-100 px-2 py-1 text-emerald-700">
            4.9% ↗
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {items.map((it) => (
          <div key={it.label}>
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>{it.label}</span>
              <span>{it.value}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className={`h-full ${it.bar}`} style={{ width: `${it.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}