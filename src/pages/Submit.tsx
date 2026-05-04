import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileCheck2, X, ScanLine, Loader2 } from "lucide-react";

const Submit = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);
  const [scanning, setScanning] = useState(false);

  const onFile = (f: File | null | undefined) => f && setFile(f);

  const handleScan = () => {
    if (!file) return;
    setScanning(true);
    setTimeout(() => {
      const similarity = Math.floor(Math.random() * 95) + 5;
      const status = similarity >= 70 ? "High Match" : similarity >= 40 ? "Medium Match" : "Low Match";
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      const type = ["png", "jpg", "jpeg", "webp", "gif"].includes(ext) ? "Image" : ext === "pdf" ? "Document" : ["mp4", "mov", "webm"].includes(ext) ? "Video" : "File";
      const result = { name: file.name, size: file.size, type, similarity, status, scannedAt: new Date().toISOString() };
      localStorage.setItem("ipms:lastScan", JSON.stringify(result));
      navigate("/result");
    }, 1600);
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Submit IP for Scanning</h1>
        <p className="text-muted-foreground mt-1">Upload a PDF, image, or video to detect similarity matches.</p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); onFile(e.dataTransfer.files?.[0]); }}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-smooth ${
          drag ? "border-primary bg-primary/5 scale-[1.01]" : "border-border bg-card hover:border-primary/50 hover:bg-secondary/40"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,image/*,video/*"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-primary grid place-items-center shadow-elegant">
          <UploadCloud className="w-10 h-10 text-primary-foreground" />
        </div>
        <h3 className="mt-6 text-xl font-semibold">Drag & drop your file here</h3>
        <p className="text-muted-foreground mt-2">or click to browse from your device</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs">
          {["PDF", "PNG", "JPG", "MP4", "MOV"].map((t) => (
            <span key={t} className="px-3 py-1 rounded-full bg-secondary text-muted-foreground font-medium">{t}</span>
          ))}
        </div>
      </div>

      {file && (
        <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4 shadow-card animate-scale-in">
          <div className="w-12 h-12 rounded-xl bg-success/10 grid place-items-center shrink-0">
            <FileCheck2 className="w-6 h-6 text-success" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold truncate">{file.name}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{(file.size / 1024).toFixed(1)} KB · Ready to scan</div>
          </div>
          <button onClick={() => setFile(null)} className="w-9 h-9 rounded-lg hover:bg-secondary grid place-items-center transition-smooth">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-end">
        <button
          onClick={() => navigate("/dashboard")}
          className="px-6 py-3 rounded-lg border border-border font-semibold hover:bg-secondary transition-smooth"
        >
          Cancel
        </button>
        <button
          onClick={handleScan}
          disabled={!file || scanning}
          className="px-8 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold shadow-elegant hover:shadow-glow transition-smooth disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
        >
          {scanning ? (<><Loader2 className="w-4 h-4 animate-spin" /> Scanning...</>) : (<><ScanLine className="w-4 h-4" /> Scan File</>)}
        </button>
      </div>
    </div>
  );
};

export default Submit;
