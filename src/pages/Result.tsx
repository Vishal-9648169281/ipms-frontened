import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, AlertTriangle, ShieldAlert, ArrowLeft, Download, RotateCw, FileText } from "lucide-react";

type ScanResult = { name: string; size: number; type: string; similarity: number; status: string; scannedAt: string };

const Result = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<ScanResult | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem("ipms:lastScan");
    if (!raw) { navigate("/submit"); return; }
    const parsed: ScanResult = JSON.parse(raw);
    setData(parsed);
    let cur = 0;
    const id = setInterval(() => {
      cur += 2;
      if (cur >= parsed.similarity) { cur = parsed.similarity; clearInterval(id); }
      setProgress(cur);
    }, 18);
    return () => clearInterval(id);
  }, [navigate]);

  if (!data) return null;

  const isHigh = data.similarity >= 70;
  const isMed = data.similarity >= 40 && data.similarity < 70;
  const accent = isHigh ? "text-destructive" : isMed ? "text-warning" : "text-success";
  const accentBg = isHigh ? "bg-destructive" : isMed ? "bg-warning" : "bg-success";
  const accentSoft = isHigh ? "bg-destructive/10" : isMed ? "bg-warning/10" : "bg-success/10";
  const StatusIcon = isHigh ? ShieldAlert : isMed ? AlertTriangle : CheckCircle2;

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference - (progress / 100) * circumference;

  return (
    <div className="max-w-5xl space-y-6">
      <button onClick={() => navigate("/submit")} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth">
        <ArrowLeft className="w-4 h-4" /> Back to Submit
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-gradient-card border border-border rounded-2xl p-8 shadow-card text-center">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${accentSoft} ${accent}`}>
            <StatusIcon className="w-3.5 h-3.5" /> Scan Complete
          </div>
          <h2 className="text-2xl font-bold mt-4">Similarity Result</h2>

          <div className="relative mx-auto mt-8 w-[220px] h-[220px]">
            <svg viewBox="0 0 200 200" className="-rotate-90 w-full h-full">
              <circle cx="100" cy="100" r={radius} stroke="hsl(var(--secondary))" strokeWidth="14" fill="none" />
              <circle
                cx="100" cy="100" r={radius}
                stroke="currentColor" strokeWidth="14" fill="none" strokeLinecap="round"
                strokeDasharray={circumference} strokeDashoffset={dash}
                className={`${accent} transition-all duration-100`}
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <div className={`text-6xl font-bold tracking-tight ${accent}`}>{progress}%</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Match Score</div>
              </div>
            </div>
          </div>

          <div className={`mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-xl ${accentSoft}`}>
            <div className={`w-3 h-3 rounded-full ${accentBg} animate-pulse`} />
            <span className={`font-bold text-lg ${accent}`}>{data.status}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto">
            {isHigh && "Significant overlap detected. We recommend reviewing this asset for potential infringement."}
            {isMed && "Moderate similarity found. Manual review is suggested to verify originality."}
            {!isHigh && !isMed && "Low similarity. Your asset appears to be original."}
          </p>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
            <h3 className="font-semibold mb-4">File Details</h3>
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="w-12 h-12 rounded-lg bg-gradient-primary grid place-items-center shrink-0">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold truncate">{data.name}</div>
                <div className="text-xs text-muted-foreground">{data.type} · {(data.size / 1024).toFixed(1)} KB</div>
              </div>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["File type", data.type],
                ["Match score", `${data.similarity}%`],
                ["Status", data.status],
                ["Scanned", new Date(data.scannedAt).toLocaleString()],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link to="/submit" className="px-4 py-3 rounded-lg border border-border font-semibold hover:bg-secondary transition-smooth inline-flex items-center justify-center gap-2">
              <RotateCw className="w-4 h-4" /> Rescan
            </Link>
            <button className="px-4 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:shadow-glow transition-smooth inline-flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
