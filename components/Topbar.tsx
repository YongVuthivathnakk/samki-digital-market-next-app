import { Bell } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
      <div className="text-lg font-semibold">
        Hello, Sorphea <span className="ml-1">👋</span>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:block">
          <div className="relative">
            <input
              placeholder="Search your product"
              className="w-[360px] rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-200"
            />
          </div>
        </div>

        <button className="h-10 w-10 rounded-full border border-slate-200 grid place-items-center hover:bg-slate-50">
          <Bell className="h-4 w-4 text-slate-600" />
        </button>

        <div className="flex items-center gap-3 rounded-full border border-slate-200 px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-slate-200" />
          <div className="text-sm font-medium">Ponh Sorphea</div>
        </div>
      </div>
    </div>
  );
}