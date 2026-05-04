import { FileBarChart, Download } from "lucide-react";

const reports = [
  { id: "RPT-1042", name: "Logo_Final_v3.png", type: "Image", match: 84, status: "High", date: "May 2, 2026" },
  { id: "RPT-1041", name: "Whitepaper_2026.pdf", type: "Document", match: 42, status: "Medium", date: "May 1, 2026" },
  { id: "RPT-1040", name: "Promo_clip.mp4", type: "Video", match: 18, status: "Low", date: "Apr 30, 2026" },
  { id: "RPT-1039", name: "Brand_guide.pdf", type: "Document", match: 71, status: "High", date: "Apr 29, 2026" },
  { id: "RPT-1038", name: "Hero_banner.jpg", type: "Image", match: 56, status: "Medium", date: "Apr 28, 2026" },
  { id: "RPT-1037", name: "Tutorial_intro.mp4", type: "Video", match: 12, status: "Low", date: "Apr 27, 2026" },
];

const statusColor: Record<string, string> = {
  High: "bg-destructive/10 text-destructive",
  Medium: "bg-warning/10 text-warning",
  Low: "bg-success/10 text-success",
};

const Reports = () => {
  return (
    <div className="max-w-7xl space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground mt-1">All your scan reports in one place.</p>
        </div>
        <button className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border font-semibold hover:bg-secondary transition-smooth">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-muted-foreground">
              <tr>
                <th className="text-left font-medium px-6 py-4">Report</th>
                <th className="text-left font-medium px-6 py-4">File</th>
                <th className="text-left font-medium px-6 py-4">Type</th>
                <th className="text-left font-medium px-6 py-4">Similarity</th>
                <th className="text-left font-medium px-6 py-4">Status</th>
                <th className="text-left font-medium px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className="border-t border-border hover:bg-secondary/40 transition-smooth">
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{r.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-secondary grid place-items-center">
                        <FileBarChart className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{r.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{r.type}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 min-w-[140px]">
                      <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div className={`h-full rounded-full ${r.match >= 70 ? "bg-destructive" : r.match >= 40 ? "bg-warning" : "bg-success"}`} style={{ width: `${r.match}%` }} />
                      </div>
                      <span className="font-semibold">{r.match}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
