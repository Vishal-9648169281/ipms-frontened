import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Upload, FileBarChart, Shield, LogOut, Bell, Search } from "lucide-react";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/submit", label: "Submit IP", icon: Upload },
  { to: "/reports", label: "Reports", icon: FileBarChart },
];

const Layout = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex w-full bg-background">
      <aside className="hidden md:flex w-64 flex-col bg-gradient-sidebar border-r border-sidebar-border">
        <div className="px-6 py-6 flex items-center gap-3 border-b border-sidebar-border">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <div className="text-sidebar-foreground font-bold tracking-tight">IPMS</div>
            <div className="text-xs text-sidebar-muted">IP Management</div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-smooth ${
                  isActive
                    ? "bg-sidebar-active/15 text-sidebar-active border-l-2 border-sidebar-active"
                    : "text-sidebar-muted hover:bg-sidebar-border/40 hover:text-sidebar-foreground"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-sidebar-border">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-sidebar-muted hover:text-sidebar-foreground hover:bg-sidebar-border/40 transition-smooth"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search IPs, scans, reports..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary border border-transparent focus:border-primary focus:outline-none text-sm transition-smooth"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-10 h-10 rounded-lg hover:bg-secondary grid place-items-center transition-smooth">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="w-9 h-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground text-sm font-semibold">
                AK
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold">Alex Kumar</div>
                <div className="text-xs text-muted-foreground">Administrator</div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 lg:p-8 overflow-auto animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
