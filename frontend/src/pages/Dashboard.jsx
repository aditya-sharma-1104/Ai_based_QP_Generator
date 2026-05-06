import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Zap, BarChart3, Target } from "lucide-react";
import Analytics from "../components/Analytics";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5001/api/stats")
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  if (!stats) return <div className="p-20 text-center text-slate-500">Loading Intelligence...</div>;

  const cards = [
    { label: "Generated Papers", value: stats.total_papers, icon: FileText, color: "text-blue-400" },
    { label: "Avg Difficulty", value: stats.avg_difficulty, icon: Target, color: "text-purple-400" },
    { label: "Most Used Topic", value: stats.most_used_topic, icon: Zap, color: "text-yellow-400" },
    { label: "AI Accuracy", value: `${stats.ai_accuracy}%`, icon: BarChart3, color: "text-green-400" },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">System Analytics</h1>
          <p className="text-slate-400">Monitoring AI performance and generation metrics.</p>
        </div>
        <div className="text-xs font-mono text-purple-400 bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20">
          Neural Core 2.5 Active
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 flex items-center gap-4"
          >
            <div className={`p-3 bg-white/5 rounded-xl ${card.color}`}>
              <card.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{card.label}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <Analytics data={stats} />
      
      <div className="glass-card p-8">
        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Recent Academic Papers</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 font-bold">PDF</div>
                <div>
                  <p className="font-medium text-slate-200">2024 Advanced DBMS Midterm_Clone_{i}</p>
                  <p className="text-xs text-slate-500">Generated 2 days ago • {100 - i * 2}% Similarity</p>
                </div>
              </div>
              <button className="text-xs font-bold text-purple-400 hover:underline">View Intelligence</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
