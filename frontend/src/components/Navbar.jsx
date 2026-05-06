import { Cpu } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="p-2 bg-purple-600 rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.5)] group-hover:scale-110 transition-transform">
            <Cpu size={24} className="text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            QuestAI
          </span>
        </Link>
        <div className="flex gap-8 text-sm font-medium">
          <Link to="/" className="text-slate-300 hover:text-white transition-colors">Generate</Link>
          <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}
