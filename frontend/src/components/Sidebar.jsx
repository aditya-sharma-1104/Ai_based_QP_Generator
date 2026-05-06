import { Layout, FilePlus, BarChart3, History, UploadCloud } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { icon: Layout, label: "Generator", path: "/" },
  { icon: UploadCloud, label: "Upload PDF", path: "/upload" },
  { icon: BarChart3, label: "Analytics", path: "/dashboard" },
  { icon: History, label: "History", path: "/history" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 border-r border-white/5 bg-slate-950/20 backdrop-blur-md h-[calc(100vh-80px)] sticky top-20">
      <div className="p-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              location.pathname === item.path
                ? "bg-purple-600/20 text-purple-400 border border-purple-600/20"
                : "text-slate-400 hover:bg-white/5"
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
