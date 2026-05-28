import React, { useState } from "react";
import {
  Sparkles,
  Brain,
  Layers,
  Calendar,
  AlertOctagon,
  Image as ImageIcon,
  Swords,
  RefreshCw,
  Plus,
  Check,
  ArrowRight,
  BookOpen,
  Quote,
  Flame,
  HelpCircle
} from "lucide-react";

interface AIIntellectLabsProps {
  onAddXP: (points: number) => void;
  setScreen: (screen: string) => void;
}

// Sub-interface definitions for AI Features state
interface Flashcard {
  id: string;
  question: string;
  answer: string;
}

interface SyllabusBlock {
  id: string;
  title: string;
  duration: string;
  startTime: string;
  day: string;
  category: string;
}

interface GapSpotterReport {
  strength: number;
  gaps: string[];
  materials: string;
}

interface VisualMetaphorData {
  metaphor: string;
  imgUrl: string | null;
}

interface Dialogue {
  speaker: "Socrates" | "Machiavelli";
  text: string;
}

interface DebateData {
  question: string;
  dialog: Dialogue[];
  analysis: string;
}

type FeatureTab = "flashcards" | "curriculum" | "gaps" | "metaphor" | "debate";

export const AIIntellectLabs: React.FC<AIIntellectLabsProps> = ({ onAddXP, setScreen }) => {
  const [activeTab, setActiveTab] = useState<FeatureTab>("flashcards");

  // ----------------------------------------
  // Feature 1 States: AI Flashcard Generator
  // ----------------------------------------
  const [flashTopic, setFlashTopic] = useState("Quantum Superposition");
  const [flashcardList, setFlashcardList] = useState<Flashcard[]>([]);
  const [flashLoading, setFlashLoading] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardsSaved, setCardsSaved] = useState(false);

  // ----------------------------------------
  // Feature 2 States: Syllabus Planner
  // ----------------------------------------
  const [syllabusGoal, setSyllabusGoal] = useState("Direct-Current Microgrids & Power Distribution");
  const [syllabusDays, setSyllabusDays] = useState(3);
  const [curriculumList, setCurriculumList] = useState<SyllabusBlock[]>([]);
  const [curriculumLoading, setCurriculumLoading] = useState(false);
  const [curriculumIntegrated, setCurriculumIntegrated] = useState(false);

  // ----------------------------------------
  // Feature 3 States: Cognitive Gap Spotter
  // ----------------------------------------
  const [gapConcept, setGapConcept] = useState("Recursion");
  const [userExplanation, setUserExplanation] = useState(
    "Recursion is a function that calls itself in a loop till memory runs out or it finishes."
  );
  const [gapReport, setGapReport] = useState<GapSpotterReport | null>(null);
  const [gapLoading, setGapLoading] = useState(false);

  // ----------------------------------------
  // Feature 4 States: Visual Metaphor Frame
  // ----------------------------------------
  const [metaphorConcept, setMetaphorConcept] = useState("Distributed Consensus");
  const [metaphorData, setMetaphorData] = useState<VisualMetaphorData | null>(null);
  const [metaphorLoading, setMetaphorLoading] = useState(false);

  // ----------------------------------------
  // Feature 5 States: Dual Debate Arena
  // ----------------------------------------
  const [debateQuery, setDebateQuery] = useState(
    "Is artificial consciousness achievable or will it always remain a simulated facade?"
  );
  const [debateResult, setDebateResult] = useState<DebateData | null>(null);
  const [debateLoading, setDebateLoading] = useState(false);
  const [votedSpeaker, setVotedSpeaker] = useState<string | null>(null);

  // Trigger Alerts
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setBannerMsg(msg);
    setTimeout(() => setBannerMsg(null), 3000);
  };

  // 1. Generate Flashcards Handler
  const handleGenerateFlashcards = async () => {
    if (!flashTopic.trim()) return;
    setFlashLoading(true);
    setIsFlipped(false);
    setCardsSaved(false);
    setActiveCardIndex(0);

    try {
      const response = await fetch("/api/gemini/generate-flashcards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: flashTopic }),
      });
      const data = await response.json();
      if (data.cards) {
        setFlashcardList(data.cards);
        triggerToast(
          data.simulator
            ? "Simulated deck constructed successfully!"
            : "Gemini successfully synthesized your Leitner flashcards!"
        );
      }
    } catch (err) {
      console.error(err);
      triggerToast("Failed to formulate cards.");
    } finally {
      setFlashLoading(false);
    }
  };

  // 2. Generate Syllabus Curriculum
  const handleGenerateCurriculum = async () => {
    if (!syllabusGoal.trim()) return;
    setCurriculumLoading(true);
    setCurriculumIntegrated(false);

    try {
      const response = await fetch("/api/gemini/generate-curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal: syllabusGoal, days: syllabusDays }),
      });
      const data = await response.json();
      if (data.blocks) {
        setCurriculumList(data.blocks);
        triggerToast("Syllabus timetable synthesized perfectly.");
      }
    } catch (err) {
      console.error(err);
      triggerToast("Error planning curriculum.");
    } finally {
      setCurriculumLoading(false);
    }
  };

  // 3. Diagnose Cognitive Gaps
  const handleDiagnoseGaps = async () => {
    if (!userExplanation.trim()) return;
    setGapLoading(true);

    try {
      const response = await fetch("/api/gemini/spot-gaps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ explanation: userExplanation, concept: gapConcept }),
      });
      const data = await response.json();
      if (data.strength !== undefined) {
        setGapReport(data);
        triggerToast("Cognitive gaps isolated! Report formulated.");
      }
    } catch (err) {
      console.error(err);
      triggerToast("Failed to analyze understanding.");
    } finally {
      setGapLoading(false);
    }
  };

  // 4. Generate Visual Metaphor & Cartoon
  const handleGenerateMetaphor = async () => {
    if (!metaphorConcept.trim()) return;
    setMetaphorLoading(true);

    try {
      const response = await fetch("/api/gemini/visual-metaphor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept: metaphorConcept }),
      });
      const data = await response.json();
      if (data.metaphor) {
        setMetaphorData(data);
        triggerToast("Analogy formulated. Visual metaphors active!");
      }
    } catch (err) {
      console.error(err);
      triggerToast("Metaphor engine failed.");
    } finally {
      setMetaphorLoading(false);
    }
  };

  // 5. Generate Dual Debate
  const handleGenerateDebate = async () => {
    if (!debateQuery.trim()) return;
    setDebateLoading(true);
    setVotedSpeaker(null);

    try {
      const response = await fetch("/api/gemini/dual-debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: debateQuery }),
      });
      const data = await response.json();
      if (data.dialog) {
        setDebateResult(data);
        triggerToast("Socrates vs Machiavelli debate initiated!");
      }
    } catch (err) {
      console.error(err);
      triggerToast("Debate simulation failed.");
    } finally {
      setDebateLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left relative">
      {/* Toast Notification */}
      {bannerMsg && (
        <div className="fixed top-24 right-6 bg-slate-900 text-white border border-slate-700 px-4 py-2.5 rounded-xl text-xs uppercase font-mono tracking-wider z-[9999] shadow-lg animate-bounce flex items-center space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 rotate-12" />
          <span>{bannerMsg}</span>
        </div>
      )}

      {/* Header Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-205 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-indigo-700 bg-indigo-50 border border-indigo-150 px-2.5 py-1 rounded">
            CogniStream AI labs
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 tracking-tight flex items-center">
            Cognitive Intellect Engine
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Five highly integrated, unique AI modules powered directly by the Gemini SDK.
          </p>
        </div>
        <div className="flex items-center space-x-1 font-mono text-[10px] bg-slate-100 border border-slate-200 p-2 rounded-xl text-slate-600">
          <span>Labs Mode:</span>
          <span className="text-blue-600 font-bold uppercase">Gemini-Multi-Model Cascade</span>
        </div>
      </div>

      {/* Lab Tabs Slider */}
      <div className="grid grid-cols-2 sm:grid-cols-5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 gap-1 shadow-inner">
        {[
          { id: "flashcards", label: "SRS Generator", icon: Layers },
          { id: "curriculum", label: "roadmap block", icon: Calendar },
          { id: "gaps", label: "Gap Diagnostic", icon: AlertOctagon },
          { id: "metaphor", label: "Metaphor Frame", icon: ImageIcon },
          { id: "debate", label: "Debate Arena", icon: Swords }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as FeatureTab)}
              className={`flex items-center justify-center space-x-2 px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer select-none font-semibold ${
                isActive
                  ? "bg-white text-blue-700 border border-slate-200/80 shadow-xs"
                  : "text-slate-600 hover:text-slate-950 hover:bg-white/40"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-blue-500" : "text-slate-400"}`} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Playgrounds Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT CARD: Form Panel Selector / Inputs (Col span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left space-y-6 shadow-xs relative">
          
          {/* Active Title Indicator */}
          <div>
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <h3 className="font-display font-medium text-sm uppercase text-slate-700 tracking-wide">
                {activeTab === "flashcards" && "Module 1: SRS Flashcard Synthesis"}
                {activeTab === "curriculum" && "Module 2: Micro-Syllabus roadmap"}
                {activeTab === "gaps" && "Module 3: Cognitive Deficit Gap Spotter"}
                {activeTab === "metaphor" && "Module 4: Metaphor Cartoonist Frame"}
                {activeTab === "debate" && "Module 5: Socrates vs Machiavelli debate"}
              </h3>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed mt-2.5">
              {activeTab === "flashcards" && "Provide any study subject. The AI will synthesize 5 spaced retrieval cards with optimized intervals based on Leitner specifications."}
              {activeTab === "curriculum" && "Declare a complex learning goal. The AI creates a timeline timetable detailing exact start times and focus segments."}
              {activeTab === "gaps" && "Explain what you comprehend about a topic. Our diagnostic engine checks accuracy, flags cognitive flaws, and highlights missed components."}
              {activeTab === "metaphor" && "Abstract concepts can be dry. Input a concept to receive a genius intuitive mental metaphor and a base64 visual generation representation."}
              {activeTab === "debate" && "Input a complex or moral debate. Two conflicting philosophical personas argue sequentially, challenging you to declare a debate winner."}
            </p>
          </div>

          {/* Active Form Sections */}
          <div className="space-y-4 flex-1 pt-2">
            
            {/* MODULE 1: FLASHCARDS FORM */}
            {activeTab === "flashcards" && (
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold text-slate-500 block">Target Study Discipline</label>
                <input
                  type="text"
                  value={flashTopic}
                  onChange={(e) => setFlashTopic(e.target.value)}
                  placeholder="e.g. Mitochondria, Quantum Entanglement, Rust Lifetimes..."
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
                <button
                  onClick={handleGenerateFlashcards}
                  disabled={flashLoading || !flashTopic.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-3xs"
                >
                  {flashLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Synthesizing Cards...</span>
                    </>
                  ) : (
                    <>
                      <Layers className="w-3.5 h-3.5" />
                      <span>Synthesize spaced Desk</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* MODULE 2: CURRICULUM FORM */}
            {activeTab === "curriculum" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-500 block">Specific Learning Goal</label>
                  <input
                    type="text"
                    value={syllabusGoal}
                    onChange={(e) => setSyllabusGoal(e.target.value)}
                    placeholder="e.g. Master React Reconciliation thread scheduling..."
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-500 block">Syllabus Intensity (Days)</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[2, 3, 4, 5].map((d) => (
                      <button
                        key={d}
                        onClick={() => setSyllabusDays(d)}
                        className={`py-2 px-3 rounded-lg border text-xs font-mono font-bold transition-all ${
                          syllabusDays === d
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {d} Days
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleGenerateCurriculum}
                  disabled={curriculumLoading || !syllabusGoal.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-3xs"
                >
                  {curriculumLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Formulating Timetable...</span>
                    </>
                  ) : (
                    <>
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Design study Syllabus</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* MODULE 3: GAPS FORM */}
            {activeTab === "gaps" && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-500 block">Topic Context</label>
                  <input
                    type="text"
                    value={gapConcept}
                    onChange={(e) => setGapConcept(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold text-slate-500 block">Your Current Simplified Definition</label>
                  <textarea
                    rows={4}
                    value={userExplanation}
                    onChange={(e) => setUserExplanation(e.target.value)}
                    placeholder="Describe how it is defined or optimized in your own words..."
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all resize-none leading-relaxed"
                  />
                </div>
                <button
                  onClick={handleDiagnoseGaps}
                  disabled={gapLoading || !userExplanation.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-3xs"
                >
                  {gapLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Diagnosing explanation...</span>
                    </>
                  ) : (
                    <>
                      <Brain className="w-3.5 h-3.5" />
                      <span>Diagnose Cognitive Gaps</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* MODULE 4: METAPHOR FORM */}
            {activeTab === "metaphor" && (
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold text-slate-500 block">Abstract/Dry Concept</label>
                <input
                  type="text"
                  value={metaphorConcept}
                  onChange={(e) => setMetaphorConcept(e.target.value)}
                  placeholder="e.g., Closure, JWT token, Docker layers..."
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500 transition-all font-mono"
                />
                <button
                  onClick={handleGenerateMetaphor}
                  disabled={metaphorLoading || !metaphorConcept.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-3xs"
                >
                  {metaphorLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Rendering Metaphor Cartoon...</span>
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Construct Metaphor Illustration</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {/* MODULE 5: DEBATE FORM */}
            {activeTab === "debate" && (
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold text-slate-500 block">Dilemma Question</label>
                <textarea
                  rows={3}
                  value={debateQuery}
                  onChange={(e) => setDebateQuery(e.target.value)}
                  placeholder="Ask any philosophical, societal, or technical paradox..."
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all resize-none leading-relaxed"
                />
                <button
                  onClick={handleGenerateDebate}
                  disabled={debateLoading || !debateQuery.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors cursor-pointer shadow-3xs"
                >
                  {debateLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Debating in Arena...</span>
                    </>
                  ) : (
                    <>
                      <Swords className="w-3.5 h-3.5" />
                      <span>Engage Duel debate</span>
                    </>
                  )}
                </button>
              </div>
            )}

          </div>

          {/* Quick Stats Disclaimer */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[10px] text-slate-500 leading-snug font-sans">
            🔥 Completed activities inside the AI Intellect Labs reward you with <strong className="text-blue-700">XP point blocks</strong> and feed directly into active calendar logs.
          </div>

        </div>

        {/* RIGHT CARD: Rich Output Rendering Slate (Col span 7) */}
        <div className="lg:col-span-7 bg-slate-50/50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between min-h-[480px] shadow-sm relative overflow-hidden">
          
          {/* Top Label */}
          <div className="flex items-center justify-between border-b border-slate-200/60 pb-3 mb-4">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
              Output Simulation Slate
            </span>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-[10px] text-slate-500 font-mono">Stream Active</span>
            </div>
          </div>

          {/* RENDERING SECTIONS ACCORDING TO SELECT TAB */}
          <div className="flex-1 flex flex-col justify-start">
            
            {/* 1. OUTPUT: FLASHCARDS FLIP-DECK WORKFLOW */}
            {activeTab === "flashcards" && (
              <div className="h-full flex flex-col justify-between space-y-6">
                {flashcardList.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
                    <Layers className="w-12 h-12 text-slate-300 stroke-1" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">No Desk Decks Generated</p>
                      <p className="text-[11px] text-slate-400 max-w-xs mt-1 leading-normal">
                        Input a topic in the left pane and synthesize the card deck. Cards have real flip interaction!
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 w-full flex-1 flex flex-col justify-between">
                    {/* Progress indicators and controller */}
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-500">
                        Card {activeCardIndex + 1} of {flashcardList.length}
                      </span>
                      <span className="text-slate-400">Click card model to flip</span>
                    </div>

                    {/* Interactive 3D flip card */}
                    <div 
                      onClick={() => setIsFlipped(!isFlipped)}
                      className="cursor-pointer perspective-1000 h-64 w-full group select-none"
                    >
                      <div className={`relative w-full h-full duration-500 transform-style-3d ${isFlipped ? "rotate-y-180" : ""}`}>
                        
                        {/* Front Side */}
                        <div className="absolute inset-0 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs backface-hidden">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded self-start">
                            Question (Front Side)
                          </span>
                          <p className="text-sm font-semibold text-slate-800 text-center leading-relaxed font-sans px-4 my-auto">
                            {flashcardList[activeCardIndex].question}
                          </p>
                          <div className="text-center text-[10px] text-slate-400 border-t border-slate-100 pt-3">
                            Touch to reveal correct solution
                          </div>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white border border-blue-200 rounded-2xl p-6 flex flex-col justify-between shadow-xs backface-hidden rotate-y-180">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded self-start border border-emerald-150">
                            Answer (Back Side)
                          </span>
                          <p className="text-xs text-slate-700 leading-relaxed text-center px-4 font-sans my-auto font-medium">
                            {flashcardList[activeCardIndex].answer}
                          </p>
                          <div className="text-center text-[10px] text-indigo-500 font-bold border-t border-blue-100 pt-3">
                            Tap again to return to Front
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Navigation controllers */}
                    <div className="flex items-center justify-between gap-4 pt-2">
                      <button
                        onClick={() => {
                          setIsFlipped(false);
                          setActiveCardIndex((prev) => Math.max(0, prev - 1));
                        }}
                        disabled={activeCardIndex === 0}
                        className="px-4 py-2 bg-white hover:bg-slate-50 disabled:opacity-40 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs uppercase cursor-pointer"
                      >
                        Prev Card
                      </button>
                      
                      {activeCardIndex < flashcardList.length - 1 ? (
                        <button
                          onClick={() => {
                            setIsFlipped(false);
                            setActiveCardIndex((prev) => Math.min(flashcardList.length - 1, prev + 1));
                          }}
                          className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 font-bold rounded-xl text-xs uppercase cursor-pointer"
                        >
                          Next Card
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (!cardsSaved) {
                              setCardsSaved(true);
                              onAddXP(150);
                              triggerToast("Added to Leitner Deck! Received +150 Brain XP!");
                            }
                          }}
                          className={`px-4 py-2 text-white font-bold rounded-xl text-xs uppercase cursor-pointer transition-all ${
                            cardsSaved 
                              ? "bg-emerald-600 hover:bg-emerald-700" 
                              : "bg-indigo-600 hover:bg-indigo-700 shadow-3xs"
                          }`}
                        >
                          {cardsSaved ? "✓ Deck Added!" : "📥 Add to Leitner SRS Deck"}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. OUTPUT: SYLLABUS ROADMAP WORKFLOW */}
            {activeTab === "curriculum" && (
              <div className="h-full flex flex-col justify-between space-y-6">
                {curriculumList.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
                    <Calendar className="w-12 h-12 text-slate-300 stroke-1" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">No Roadmap Timetable Built</p>
                      <p className="text-[11px] text-slate-400 max-w-xs mt-1 leading-normal">
                        Input a target study subject or topic goal on the left parameter block to synthesize your timeline roadmap.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 font-mono">
                        Calculated Micro-Curriculum Roadmap
                      </span>
                      <h4 className="font-semibold text-sm text-slate-800 leading-tight mt-1 truncate">
                        Curriculum Target: {syllabusGoal}
                      </h4>
                    </div>

                    {/* Timeline representation list */}
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                      {curriculumList.map((block, idx) => (
                        <div key={block.id} className="flex items-start space-x-3 text-left">
                          {/* Circle indicator */}
                          <div className="flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-blue-105 border border-blue-400 flex items-center justify-center text-[10px] font-mono font-bold text-blue-700 shadow-3xs">
                              {idx + 1}
                            </div>
                            {idx < curriculumList.length - 1 && (
                              <div className="w-[1.5px] h-10 bg-slate-205 mt-1" />
                            )}
                          </div>
                          
                          {/* Inner Data Block */}
                          <div className="flex-1 bg-white border border-slate-200 hover:border-blue-200 hover:bg-blue-50/10 p-3.5 rounded-xl transition-all shadow-3xs">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] uppercase tracking-wider font-bold text-blue-600 bg-blue-50 border border-blue-150 px-1.5 py-0.5 rounded">
                                {block.day} @ {block.startTime}
                              </span>
                              <span className="text-[10px] text-slate-450 font-mono">⏱️ {block.duration}</span>
                            </div>
                            <p className="text-xs font-semibold text-slate-800 leading-relaxed mt-2">
                              {block.title}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Integration triggers */}
                    <button
                      onClick={() => {
                        if (!curriculumIntegrated) {
                          setCurriculumIntegrated(true);
                          onAddXP(100);
                          triggerToast("Micro-Curriculum Integrated into Study Plan! +100 XP!");
                        }
                      }}
                      className={`w-full text-center py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                        curriculumIntegrated 
                          ? "bg-slate-300 text-slate-600 cursor-not-allowed" 
                          : "bg-blue-600 text-white hover:bg-blue-700 shadow-3xs"
                      }`}
                      disabled={curriculumIntegrated}
                    >
                      {curriculumIntegrated ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Timeline Integrated (XP Claimed)</span>
                        </>
                      ) : (
                        <>
                          <span>Integrate into Study Timeline Calendar</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 3. OUTPUT: COGNITIVE GAP SPOTTER */}
            {activeTab === "gaps" && (
              <div className="h-full flex flex-col justify-between space-y-5">
                {!gapReport ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
                    <AlertOctagon className="w-12 h-12 text-slate-300 stroke-1" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">Diagnostic Unformulated</p>
                      <p className="text-[11px] text-slate-400 max-w-xs mt-1 leading-normal">
                        Submit your self-explanation on the left panel to isolate flaws or missing parameters.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 text-left flex-1 flex flex-col justify-between">
                    
                    {/* Compass gauge */}
                    <div className="bg-white border border-slate-205 p-4 rounded-xl flex items-center justify-between shadow-3xs">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest font-mono text-slate-450 font-bold block">
                          Comprehension strength
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 font-mono mt-1">
                          Score: <span className={gapReport.strength > 60 ? "text-emerald-600" : "text-amber-600"}>{gapReport.strength}% Strength</span>
                        </h4>
                      </div>
                      <div className="w-24 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-205">
                        <div 
                          className={`h-full ${gapReport.strength > 60 ? "bg-emerald-500" : "bg-amber-500"}`}
                          style={{ width: `${gapReport.strength}%` }}
                        />
                      </div>
                    </div>

                    {/* Spotter errors */}
                    <div className="space-y-1.5 flex-1 max-h-48 overflow-y-auto pr-1">
                      <span className="text-[9px] uppercase font-bold text-slate-450 tracking-wider block">
                        Misconceptions / Blindspots Discovered
                      </span>
                      {gapReport.gaps.map((gap, idx) => (
                        <div 
                          key={idx}
                          className="flex items-start space-x-2 bg-amber-50/60 border border-amber-200/80 p-2.5 rounded-xl text-slate-700 text-xs font-sans leading-relaxed"
                        >
                          <span className="text-amber-500 mt-0.5">⚠️</span>
                          <span>{gap}</span>
                        </div>
                      ))}
                    </div>

                    {/* Remedial Guidance notes */}
                    <div className="bg-indigo-50 border border-indigo-150 p-4 rounded-xl text-slate-800 text-xs">
                      <div className="flex items-center space-x-1 border-b border-indigo-100 pb-1.5 mb-2 font-bold uppercase text-[9px] text-indigo-700">
                        <BookOpen className="w-3 h-3" />
                        <span>Suggested Remedial Review Note</span>
                      </div>
                      <p className="leading-relaxed text-[11px] italic font-sans text-indigo-950">
                        "{gapReport.materials}"
                      </p>
                    </div>

                    {/* Re-diagnosis Trigger */}
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-sans border-t border-slate-150 pt-2">
                      <span>XP Metric calculation logged</span>
                      <button 
                        onClick={() => {
                          onAddXP(75);
                          triggerToast("Synthesizing diagnostic experience! +75 XP!");
                        }}
                        className="text-blue-700 hover:text-blue-800 font-bold uppercase transition"
                      >
                        Claim Diagnostic XP (+75 XP)
                      </button>
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* 4. OUTPUT: VISUAL METAPHOR CARTOONIST */}
            {activeTab === "metaphor" && (
              <div className="h-full flex flex-col justify-between space-y-6">
                {!metaphorData ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
                    <ImageIcon className="w-12 h-12 text-slate-300 stroke-1" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">Unrendered Illustration Metadata</p>
                      <p className="text-[11px] text-slate-400 max-w-xs mt-1 leading-normal">
                        Submit a concept parameters block. Gemini will think a genius analogy and draw a visual metaphor diagram.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 text-left items-stretch flex-1">
                    
                    {/* Metaphor text explanation */}
                    <div className="md:col-span-7 flex flex-col justify-between p-4 bg-white border border-slate-200 rounded-xl space-y-3.5 shadow-3xs">
                      <div>
                        <div className="flex items-center space-x-1 text-[9px] text-slate-400 uppercase font-mono border-b border-slate-100 pb-1.5 mb-1.5 font-bold">
                          <Quote className="w-3 h-3 text-indigo-600" />
                          <span>Concept Metaphor explanation</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans mt-1">
                          {metaphorData.metaphor}
                        </p>
                      </div>

                      <div className="mt-2.5">
                        <span className="text-[8.5px] uppercase tracking-wider text-slate-400 block font-mono">
                          Target Abstract Discipline
                        </span>
                        <span className="text-xs font-bold font-mono text-indigo-700 leading-none block mt-0.5">
                          {metaphorConcept}
                        </span>
                      </div>
                    </div>

                    {/* Metaphor Image Draw Slot */}
                    <div className="md:col-span-5 bg-white border border-slate-205 rounded-xl p-3.5 flex flex-col items-center justify-center text-center min-h-[180px] shadow-3xs group relative overflow-hidden">
                      {metaphorData.imgUrl ? (
                        <div className="w-full h-full flex flex-col items-center justify-between">
                          <img 
                            src={metaphorData.imgUrl} 
                            alt={metaphorConcept}
                            className="aspect-square w-full rounded-lg object-contain border border-slate-150 shadow-inner group-hover:scale-102 duration-300 transition-transform"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[8px] font-mono uppercase text-slate-400 mt-2 block">
                            Gemini-2.5-Image Synthesis
                          </span>
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-slate-400 font-sans space-y-2">
                          <Brain className="w-10 h-10 text-indigo-400/80 stroke-1.5 animate-pulse" />
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">
                              Abstract SVG Schema
                            </span>
                            <span className="text-[9px] text-slate-400 block leading-tight">
                              [Sandbox metadata rendered instead of raw pixel matrices]
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </div>
            )}

            {/* 5. OUTPUT: DUAL DEBATE ARENA */}
            {activeTab === "debate" && (
              <div className="h-full flex flex-col justify-between space-y-5">
                {!debateResult ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
                    <Swords className="w-12 h-12 text-slate-300 stroke-1" />
                    <div>
                      <p className="text-xs font-bold uppercase text-slate-500">Debate Closed</p>
                      <p className="text-[11px] text-slate-400 max-w-xs mt-1 leading-normal">
                        Submit a dilemma paradox onto the duel model system on the left to activate Socrates vs Machiavelli dialogue sequence.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 flex-1 flex flex-col justify-between text-left">
                    {/* Active Question banner */}
                    <div className="p-3 bg-white border border-slate-205 rounded-xl shadow-3xs">
                      <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono font-bold block">
                        Paradox Under scrutiny
                      </span>
                      <p className="text-xs text-slate-800 italic mt-0.5 font-sans leading-relaxed">
                        "{debateResult.question}"
                      </p>
                    </div>

                    {/* Dialogue loop panel */}
                    <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                      {debateResult.dialog.map((msg, idx) => {
                        const isSocrates = msg.speaker === "Socrates";
                        return (
                          <div 
                            key={idx} 
                            className={`flex ${isSocrates ? "justify-start" : "justify-end"} text-left w-full`}
                          >
                            <div className={`p-3.5 rounded-xl text-xs max-w-[85%] border shadow-3xs text-left leading-relaxed ${
                              isSocrates 
                                ? "bg-slate-50 border-slate-200 text-slate-800" 
                                : "bg-blue-50/60 border-blue-150 text-slate-800"
                            }`}>
                              <p className="text-[10px] font-bold uppercase tracking-wider flex items-center mb-1.5">
                                <span className="mr-1">{isSocrates ? "🛡️ Socrates" : "⚙️ Machiavelli"}</span>
                              </p>
                              <p className={`${isSocrates ? "text-indigo-950 font-sans" : "text-sky-950 font-sans font-medium"}`}>
                                {msg.text}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Dual agent compromise analysis */}
                    <div className="p-3.5 bg-slate-900 text-white rounded-xl text-[10.5px] leading-relaxed">
                      <span className="text-[8.5px] uppercase text-indigo-400 font-bold block font-mono">
                        Dual Arena Analytical Synthesis
                      </span>
                      <p className="font-sans leading-relaxed text-slate-300 mt-1">
                        {debateResult.analysis}
                      </p>
                    </div>

                    {/* Interaction: Voting Trigger */}
                    <div className="flex items-center justify-between border-t border-slate-150 pt-3">
                      <span className="text-[9.5px] text-slate-500 font-mono font-bold">Pick Winner:</span>
                      
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => {
                            if (!votedSpeaker) {
                              setVotedSpeaker("Socrates");
                              onAddXP(80);
                              triggerToast("Voted for Socrates! Earned +80 XP!");
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                            votedSpeaker === "Socrates"
                              ? "bg-indigo-600 text-white"
                              : votedSpeaker 
                                ? "bg-slate-150 text-slate-400 cursor-not-allowed"
                                : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          Socrates Truth
                        </button>
                        <button
                          onClick={() => {
                            if (!votedSpeaker) {
                              setVotedSpeaker("Machiavelli");
                              onAddXP(80);
                              triggerToast("Voted for Machiavelli! Earned +80 XP!");
                            }
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                            votedSpeaker === "Machiavelli"
                              ? "bg-blue-600 text-white"
                              : votedSpeaker 
                                ? "bg-slate-150 text-slate-400 cursor-not-allowed"
                                : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          Machiavelli Realism
                        </button>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
