import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import StatCards from "./StatCards";
import SalesAreaCard from "./SalesAreaCard";
import RecentOrdersCard from "./RecentOrdersCard";
import SalesOverviewCard from "./SalesOverviewCard";

export default function DashboardPage() {
  return (
    <div className="min-h-screen p-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="grid grid-cols-12">
          <aside className="col-span-12 md:col-span-3 lg:col-span-2 border-r border-slate-200">
            <Sidebar />
          </aside>

          <main className="col-span-12 md:col-span-9 lg:col-span-10">
            <Topbar />

            <div className="p-6 space-y-6">
              <StatCards />

              {/*  Fixed layout (full width now) */}
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12">
                  <SalesAreaCard />
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-8">
                  <RecentOrdersCard />
                </div>
                <div className="col-span-12 lg:col-span-4">
                  <SalesOverviewCard />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}