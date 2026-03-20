import { LayoutDashboard, Package, CreditCard, ShoppingBag, MessageSquare, Mail, Calendar, Settings, LogOut } from "lucide-react";

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Products", icon: Package },
  { label: "Payments", icon: CreditCard },
  { label: "Orders", icon: ShoppingBag },
  { label: "Chat", icon: MessageSquare },
  { label: "Mail", icon: Mail },
  { label: "Calender", icon: Calendar },
];

export default function Sidebar() {
  return (
    <div className="h-full p-5 flex flex-col">
      <div className="flex items-center gap-2 px-2 py-3">
        <div className="h-9 w-9 rounded-full bg-emerald-600 text-white grid place-items-center font-semibold">
          
        </div>
        <div className="font-semibold">Samki</div>
      </div>

      <nav className="mt-4 space-y-1">
        {nav.map((item) => (
          <button
            key={item.label}
            className={[
              "w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm",
              item.active
                ? "bg-emerald-600 text-white"
                : "text-slate-600 hover:bg-slate-50",
            ].join(" ")}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 space-y-1">
        <button className="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <Settings className="h-4 w-4" />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </div>
  );
}