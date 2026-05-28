import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  Sparkles, 
  X, 
  ChevronRight, 
  GripHorizontal, 
  BookOpen, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Eye, 
  Award,
  BookMarked
} from "lucide-react";

interface QuickNotesSidebarProps {
  topicId: string;
  topicTitle: string;
  onAddXP?: (points: number) => void;
}

interface NotesAnalysis {
  topicTitle: string;
  conceptClarityScore: number;
  cognitiveGaps: string[];
  correctionAndPolish: string;
  derivedRetentionRule: string;
  suggestedChallengeQuestion: string;
  expectedAnswer: string;
}

export const QuickNotesSidebar: React.FC<QuickNotesSidebarProps> = ({
  topicId,
  topicTitle,
  onAddXP
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<NotesAnalysis | null>(null);
  const [revealAnswer, setRevealAnswer] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");

  // Load notes from local storage upon topic changes
  useEffect(() => {
    const saved = localStorage.getItem(`cognistream-notes-${topicId}`);
    setNotes(saved || "");
    setAnalysis(null);
    setRevealAnswer(false);
    setErrorMsg("");
    setSuccessMsg("");
  }, [topicId]);

  // Persist notes changes
  const handleNotesChange = (val: string) => {
    setNotes(val);
    localStorage.setItem(`cognistream-notes-${topicId}`, val);
  };

  const handleRefineNotes = async () => {
    if (!notes.trim()) {
      setErrorMsg("Please write down at least a sentence of your own takeaways first.");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    setRevealAnswer(false);

    try {
      const response = await fetch("/api/gemini/refine-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          notes: notes,
          topicTitle: topicTitle
        })
      });

      const data = await response.json();
      if (data.analysis) {
        setAnalysis(data.analysis as NotesAnalysis);
        setSuccessMsg("Takeaways consolidated through Feynman analysis!");
        if (onAddXP) {
          onAddXP(250); // Award XP for active Feynman retrieval
        }
      } else {
        setErrorMsg(data.error || "Failed to analyze study guidelines.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Network error. Backup simulator was unable to load.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Pulsating Toggle Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-[45] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full p-4 shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer group border border-blue-500/30"
        title="Open Floating Feynman Quick Notes"
      >
        <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping group-hover:block hidden" />
        <FileText className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 text-xs font-bold uppercase tracking-wider font-mono">
          Feynman Notes
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            drag
            dragHandleClassName="drag-handle-pad"
            dragMomentum={false}
            dragElastic={0.05}
            initial={{ opacity: 0, scale: 0.9, y: 100 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="fixed bottom-36 right-6 z-[49] w-[370px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[520px]"
          >
            {/* Draggable Header handle strip */}
            <div className="drag-handle-pad bg-slate-50 dark:bg-slate-950 px-4 py-3 border-b border-slate-150 dark:border-slate-850 flex items-center justify-between cursor-grab active:cursor-grabbing text-left shrink-0">
              <div className="flex items-center space-x-2">
                <GripHorizontal className="w-4 h-4 text-slate-400 group-hover:text-slate-500" />
                <span className="text-[10px] uppercase font-bold text-slate-500 font-mono tracking-wider">
                  Feynman Takeaways Pad
                </span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="text-[9px] bg-blue-50 text-blue-600 border border-blue-150 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-900 font-mono font-bold px-1.5 py-0.5 rounded leading-none">
                  DRAGGABLE
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Sidebar Scroll Container */}
            <div className="p-4 flex-1 overflow-y-auto space-y-4 text-left custom-scrollbar">
              <div className="space-y-1">
                <h4 className="font-display font-semibold text-xs text-slate-900 dark:text-slate-200 leading-none">
                  {topicTitle}
                </h4>
                <p className="text-[10px] text-slate-550 dark:text-slate-400 leading-relaxed">
                  Write the concept down as if explaining it to a complete novice. The best way to identify gaps.
                </p>
              </div>

              {/* Note input area */}
              <div className="space-y-1">
                <textarea
                  value={notes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="E.g., Quantum entanglement means two particles are born together and their spins are linked so that if you change spin A, spin B instantly changes..."
                  className="w-full h-24 p-3 border border-slate-205 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/50 text-[11px] font-sans leading-relaxed text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 placeholder-slate-400 focus:bg-white dark:focus:bg-slate-950"
                />
                <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                  <span>Character count: {notes.length}</span>
                  <span className="text-blue-600 cursor-pointer hover:underline" onClick={() => handleNotesChange("")}>Clear</span>
                </div>
              </div>

              {/* API and Success alerts */}
              {errorMsg && (
                <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-xl text-[10px] text-rose-600 space-y-1 text-left flex items-start gap-1.5 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl text-[10px] text-emerald-700 space-y-1 text-left flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* Action Trigger */}
              <button
                onClick={handleRefineNotes}
                disabled={loading}
                className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1 px-4 cursor-pointer transition-all ${
                  loading
                    ? "bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                }`}
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing conceptual gaps...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Refine with Socratic AI (+250 XP)</span>
                  </>
                )}
              </button>

              {/* Feynman AI Analysis Response Panel */}
              {analysis && (
                <div className="space-y-4 border-t border-slate-100 dark:border-slate-850 pt-4 animate-fade-in text-xs">
                  {/* Title & Clarity Meter */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                      Feynman Diagnostic Result
                    </span>
                    <div className="flex items-center space-x-1.5 bg-blue-50 dark:bg-blue-950/40 px-2 py-1 rounded">
                      <span className="text-[9px] font-mono font-bold text-slate-500">Clarity:</span>
                      <strong className="text-blue-700 dark:text-blue-400 font-mono font-bold">
                        {analysis.conceptClarityScore}%
                      </strong>
                    </div>
                  </div>

                  {/* Cognitive Gaps Checklist */}
                  {analysis.cognitiveGaps && analysis.cognitiveGaps.length > 0 && (
                    <div className="space-y-1.5 bg-amber-50/50 border border-amber-200/50 dark:bg-amber-950/10 dark:border-amber-900/50 p-3 rounded-xl">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 font-mono">
                        ⚠️ Detected Gaps / Omissions
                      </span>
                      <ul className="space-y-1 text-[10px] text-slate-600 dark:text-slate-350 list-disc pl-3">
                        {analysis.cognitiveGaps.map((gap, idx) => (
                          <li key={idx} className="leading-normal">{gap}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Socratic Polish */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 font-mono">
                      💡 Socratic Refinement
                    </span>
                    <p className="text-[10px] text-slate-650 dark:text-slate-300 leading-relaxed font-sans block bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-lg border border-slate-150 dark:border-slate-850">
                      {analysis.correctionAndPolish}
                    </p>
                  </div>

                  {/* Memorization Mnemonic Code */}
                  <div className="space-y-1 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 border border-indigo-200/30 p-2.5 rounded-xl">
                    <div className="flex items-center space-x-1 text-indigo-700 dark:text-indigo-400">
                      <BookMarked className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-bold uppercase font-mono tracking-wider">
                        Retention Rule
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-600 dark:text-slate-300 font-mono leading-relaxed mt-1">
                      {analysis.derivedRetentionRule}
                    </p>
                  </div>

                  {/* Quick Verification Quiz Challenge */}
                  <div className="space-y-2 bg-slate-50 dark:bg-slate-950 border border-slate-150 dark:border-slate-850 p-3 rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-mono">
                        🎯 Challenge Question
                      </span>
                    </div>
                    <p className="text-[10.5px] font-medium text-slate-850 dark:text-slate-200 leading-snug">
                      {analysis.suggestedChallengeQuestion}
                    </p>

                    {revealAnswer ? (
                      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-2.5 border border-emerald-200/50 rounded-lg text-[10px] text-emerald-800 dark:text-emerald-450 leading-relaxed font-mono animate-fade-in text-left">
                        <strong>Expected explanation:</strong> {analysis.expectedAnswer}
                      </div>
                    ) : (
                      <button
                        onClick={() => setRevealAnswer(true)}
                        className="w-full border border-blue-200 bg-white hover:bg-blue-50 text-blue-600 text-[10px] font-bold py-1.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Self-Verify Answer</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
