import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, FileText, Layout, BarChart3, Clock, Zap, Cpu, Brain } from "lucide-react";
import QuestionPreview from "../components/QuestionPreview";

const AI_MESSAGES = [
  "Analyzing curriculum standards...",
  "Structuring Blooms Taxonomy...",
  "Generating high-rigor questions...",
  "Calibrating difficulty levels...",
  "Generating solutions & keys...",
];

export default function Home() {
  const [form, setForm] = useState({
    subject: "", topics: "", difficulty: "Medium", marks: "100", duration: "3 Hours"
  });
  const [paper, setPaper] = useState("");
  const [loading, setLoading] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const generatePaper = async () => {
    if (!form.subject) return alert("Please enter a subject");
    setLoading(true);
    setPaper("");
    const interval = setInterval(() => setMsgIndex(p => (p + 1) % AI_MESSAGES.length), 2000);
    
    try {
      const response = await fetch("http://localhost:5001/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setPaper(data.paper);
    } catch (err) {
      alert("AI Neural Link Failed. Check backend.");
    } finally {
      setLoading(false);
      clearInterval(interval);
    }
  };

  return (
    <div className="p-8 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-black tracking-tight">
          Generate <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">Academic Intelligence</span>
        </h1>
        <p className="text-slate-400 leading-relaxed">
          Create professional examinations, complete with answer keys and step-by-step solutions, in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-4">
          <motion.div className="glass-card p-8 space-y-6" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-2 block">Exam Subject</label>
                <input name="subject" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500/50 outline-none" placeholder="e.g. Quantum Physics" onChange={handleChange} />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-2 block">Topics</label>
                <textarea name="topics" rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500/50 outline-none resize-none" placeholder="Topics separated by commas..." onChange={handleChange} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <select name="difficulty" className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3" onChange={handleChange}>
                  <option>Easy</option><option>Medium</option><option>Hard</option>
                </select>
                <input name="marks" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3" placeholder="Marks" onChange={handleChange} />
                <input name="duration" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3" placeholder="Duration" onChange={handleChange} />
              </div>
            </div>
            <button onClick={generatePaper} disabled={loading} className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl font-black flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(124,58,237,0.3)] transition-all">
              {loading ? <Zap className="animate-spin" /> : <Sparkles />}
              {loading ? "CRAFTING INTELLIGENCE..." : "GENERATE EXAM SYSTEM"}
            </button>
          </motion.div>
        </div>

        <div className="xl:col-span-8">
          <div className="glass-card min-h-[600px] p-8 overflow-hidden">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div key="loader" className="h-[500px] flex flex-col items-center justify-center space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="w-20 h-20 rounded-full border-2 border-purple-500/20 border-t-purple-500 animate-spin" />
                  <p className="text-xl font-bold">{AI_MESSAGES[msgIndex]}</p>
                </motion.div>
              ) : paper ? (
                <QuestionPreview paper={paper} subject={form.subject} duration={form.duration} marks={form.marks} />
              ) : (
                <div className="h-[500px] flex flex-col items-center justify-center text-slate-700 opacity-20">
                  <Brain size={150} strokeWidth={0.5} />
                  <p className="font-black tracking-[0.5em] uppercase mt-8">Awaiting Neural Link</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
