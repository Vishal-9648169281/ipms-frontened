import { Link } from "react-router-dom";
import { FileCheck2, ScanLine, GitCompareArrows, FileBarChart, ArrowUpRight, TrendingUp, Upload } from "lucide-react";

const stats = [
  { label: "Total IP", value: "1,284", change: "+12.4%", icon: FileCheck2, color: "from-blue-500 to-blue-600" },
  { label: "Scans", value: "8,492", change: "+23.1%", icon: ScanLine, color: "from-cyan-500 to-blue-500" },
  { label: "Matches", value: "342", change: "+5.7%", icon: GitCompareArrows, color: "from-amber-500 to-orange-500" },
  { label: "Reports", value: "97", change: "+2.3%", icon: FileBarChart, color: "from-emerald-500 to-teal-500" },
];

const recent = [
  { name: "Logo_Final_v3.png", type: "Image", match: 84, status: "High" },
  { name: "Whitepaper_2026.pdf", type: "Document", match: 42, status: "Medium" },
  { name: "Promo_clip.mp4", type: "Video", match: 18, status: "Low" },
  { name: "Brand_guide.pdf", type: "Document", match: 71, status: "High" },
];

const statusColor: Record<string, string> = {
  High: "bg-destructive/10 text-destructive",
  Medium: "bg-warning/10 text-warning",
  Low: "bg-success/10 text-success",
};

const Dashboard = () => {
  return (
    <div className="space-y-8 max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back. Here's what's happening with your IP portfolio.</p>
        </div>
        <Link to="/submit" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold shadow-elegant hover:shadow-glow transition-smooth">
          <Upload className="w-4 h-4" /> Submit IP
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(({ label, value, change, icon: Icon, color }) => (
          <div key={label} className="bg-gradient-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elegant transition-smooth animate-scale-in">
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} grid place-items-center shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xs font-semibold text-success flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> {change}
              </span>
            </div>
            <div className="mt-5">
              <div className="text-3xl font-bold tracking-tight">{value}</div>
              <div className="text-sm text-muted-foreground mt-1">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-card">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-lg">Recent Scans</h3>
            <Link to="/reports" className="text-sm text-primary font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-2">
            {recent.map((r) => (
              <div key={r.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary transition-smooth">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-secondary grid place-items-center shrink-0">
                    <FileCheck2 className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium truncate">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-bold">{r.match}%</div>
                    <div className="text-xs text-muted-foreground">similarity</div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[r.status]}`}>{r.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-sidebar text-sidebar-foreground rounded-2xl p-6 shadow-card relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/30 blur-3xl" />
          <div className="relative">
            <h3 className="font-semibold text-lg">Run a quick scan</h3>
            <p className="text-sm text-sidebar-muted mt-2">Upload a file to detect similarity across our global IP database.</p>
            <Link to="/submit" className="mt-6 inline-flex items-center gap-2 bg-white text-primary px-4 py-2.5 rounded-lg font-semibold hover:bg-white/90 transition-smooth">
              <Upload className="w-4 h-4" /> Start Scan
            </Link>
            <div className="mt-8 pt-6 border-t border-sidebar-border space-y-3">
              {[["AI matching", "Active"], ["Database", "12.4M assets"], ["Last sync", "2 min ago"]].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-sidebar-muted">{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
