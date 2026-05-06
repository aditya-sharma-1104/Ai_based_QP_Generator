import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import UploadPDF from "./pages/UploadPDF";
import "./index.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        {/* Background Decor */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px] animate-pulse delay-700" />
        </div>

        <Navbar />
        
        <div className="flex pt-20">
          <Sidebar />
          <main className="flex-1 overflow-y-auto h-[calc(100vh-80px)]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload" element={<UploadPDF />} />
              <Route path="/history" element={<div className="p-20 text-center opacity-20 font-black tracking-widest uppercase">Archive Locked</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
