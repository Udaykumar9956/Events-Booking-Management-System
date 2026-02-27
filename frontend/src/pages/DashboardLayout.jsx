import { NavLink, Outlet } from "react-router-dom";

export default function DashboardLayout({ role = "organizer" }) {
  const organizerNav = [
    { path: "/dashboard", label: "Create Event" },
    { path: "/dashboard/my-events", label: "My Events" },
    { path: "/dashboard/event-bookings", label: "Event Bookings" },
  ];

  const adminNav = [
    { path: "/admin/dashboard", label: "All Events" },
    { path: "/admin/dashboard/all-users", label: "All Users" },
    { path: "/admin/dashboard/all-bookings", label: "All Bookings" },
  ];

  const navItems = role === "admin" ? adminNav : organizerNav;

  return (
    <section className="bg-[#020617] min-h-screen text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* SIDEBAR - Command Center Style */}
          <aside className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 sticky top-28 backdrop-blur-sm">

              {/* Profile Section */}
              <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-violet-600/20">
                  <span className="text-white font-black text-xl">U</span>
                </div>
                <div>
                  <p className="font-black text-white tracking-tight">User Name</p>
                  <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest mt-0.5">{role}</p>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/dashboard" || item.path === "/admin/dashboard"}
                    className={({ isActive }) =>
                      `flex items-center px-5 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-300
                      ${
                        isActive
                          ? "bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                          : "text-slate-500 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              {/* Quick Actions / Logout Placeholder */}
              <div className="mt-12 pt-6 border-t border-white/5">
                 <button className="flex items-center gap-3 px-5 py-2 text-[10px] font-bold text-slate-600 hover:text-rose-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign Out
                 </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT - Clean Glass Panel */}
          <main className="lg:col-span-3">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 min-h-[600px] shadow-2xl relative overflow-hidden group">
              {/* Internal decorative glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-violet-600/10 rounded-full blur-[100px] -z-10 group-hover:bg-violet-600/20 transition-colors duration-700"></div>
              
              <div className="relative z-10">
                <Outlet />
              </div>
            </div>
          </main>

        </div>
      </div>
    </section>
  );
}