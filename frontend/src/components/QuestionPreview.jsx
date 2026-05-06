import { useState, useRef } from "react";
import { Download, Printer, Copy, FileText, CheckCircle2, Lightbulb } from "lucide-react";
import ReactMarkdown from "react-markdown";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function QuestionPreview({ paper, subject, duration, marks }) {
  const [activeTab, setActiveTab] = useState("paper");
  const paperRef = useRef(null);

  if (!paper) return null;

  // Simple splitting of paper, answer key, and solutions if present in the markdown
  // For a robust app, the backend should return these separately.
  // Here we assume the AI outputs them with clear headings.
  const sections = {
    paper: paper.split("Answer Key")[0].split("Solutions")[0],
    key: (paper.split("Answer Key")[1] || "").split("Solutions")[0],
    solutions: paper.split("Solutions")[1] || ""
  };

  const downloadPDF = async () => {
    const canvas = await html2canvas(paperRef.current, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${subject}_QuestAI.pdf`);
  };

  const tabs = [
    { id: "paper", label: "Question Paper", icon: FileText },
    { id: "key", label: "Answer Key", icon: CheckCircle2 },
    { id: "solutions", label: "Step Solutions", icon: Lightbulb },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "text-slate-400 hover:text-white"
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={downloadPDF} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-slate-300">
            <Download size={18} />
          </button>
          <button onClick={() => window.print()} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-slate-300">
            <Printer size={18} />
          </button>
          <button onClick={() => { navigator.clipboard.writeText(sections[activeTab]); alert("Copied!"); }} className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-slate-300">
            <Copy size={18} />
          </button>
        </div>
      </div>

      <div className="exam-preview bg-white text-slate-900" ref={paperRef}>
        <div className="text-center border-b-2 border-slate-900 pb-6 mb-8 uppercase tracking-widest">
          <h2 className="text-3xl font-black mb-1">University Examination</h2>
          <p className="text-sm font-bold">Department of Advanced Studies</p>
          <div className="mt-4 flex justify-between text-xs border-t border-slate-200 pt-4 px-10">
            <span>Subject: {subject}</span>
            <span>Mode: {activeTab.toUpperCase()}</span>
            <span>Marks: {marks}</span>
          </div>
        </div>
        <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:font-serif">
          <ReactMarkdown>{sections[activeTab] || `No ${activeTab} data generated for this paper.`}</ReactMarkdown>
        </div>
        <div className="mt-20 pt-8 border-t border-slate-200 text-center text-[10px] text-slate-400 uppercase tracking-widest italic">
          --- END OF {activeTab.toUpperCase()} | QUESTAI SYSTEM ---
        </div>
      </div>
    </div>
  );
}
