import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileType, CheckCircle2, Zap, Sparkles, Brain } from "lucide-react";
import QuestionPreview from "../components/QuestionPreview";

export default function UploadPDF() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("notes"); // 'notes' or 'clone'
  const [loading, setLoading] = useState(false);
  const [paper, setPaper] = useState("");

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Select a PDF first");
    setLoading(true);
    setPaper("");
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mode", mode);

    try {
      const response = await fetch("http://localhost:5001/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setPaper(data.paper);
    } catch (err) {
      alert("PDF Processing Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-black mb-2 uppercase tracking-tighter">PDF Neural Processor</h1>
          <p className="text-slate-400">Extract intelligence from notes or clone previous exam patterns.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => setMode("notes")}
            className={`p-6 rounded-2xl border transition-all text-left space-y-2 ${mode === 'notes' ? 'bg-purple-600/10 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-slate-500'}`}
          >
            <div className="flex justify-between items-center">
              <FileType size={24} />
              {mode === 'notes' && <CheckCircle2 size={16} className="text-purple-500" />}
            </div>
            <p className="font-bold">Teacher Notes → Exam</p>
            <p className="text-xs opacity-70">Generate questions strictly from your uploaded PDF material.</p>
          </button>
          <button 
            onClick={() => setMode("clone")}
            className={`p-6 rounded-2xl border transition-all text-left space-y-2 ${mode === 'clone' ? 'bg-blue-600/10 border-blue-500 text-white' : 'bg-white/5 border-white/5 text-slate-500'}`}
          >
            <div className="flex justify-between items-center">
              <Brain size={24} />
              {mode === 'clone' && <CheckCircle2 size={16} className="text-blue-500" />}
            </div>
            <p className="font-bold">Exam Pattern Cloner</p>
            <p className="text-xs opacity-70">Upload a past paper to clone its structure and distribution.</p>
          </button>
        </div>

        <div className="glass-card p-12 flex flex-col items-center justify-center border-dashed border-2 border-white/10 space-y-6">
          <input type="file" id="pdf-upload" className="hidden" accept=".pdf" onChange={handleFileChange} />
          <label htmlFor="pdf-upload" className="flex flex-col items-center cursor-pointer group">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-purple-600/20 transition-all mb-4">
              <Upload className="text-slate-400 group-hover:text-purple-400" />
            </div>
            <p className="font-bold text-slate-300">{file ? file.name : "Drop PDF or Click to Upload"}</p>
            <p className="text-xs text-slate-500 mt-1">Maximum size: 10MB</p>
          </label>
          
          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            className="px-10 py-3 bg-purple-600 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-500 disabled:opacity-50 transition-all"
          >
            {loading ? <Zap className="animate-spin" /> : <Sparkles />}
            {loading ? "PROCESSING..." : "START NEURAL EXTRACTION"}
          </button>
        </div>

        <AnimatePresence>
          {paper && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 min-h-[600px]">
              <QuestionPreview paper={paper} subject={file?.name.replace('.pdf', '')} duration="Based on Pattern" marks="Auto-calculated" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
