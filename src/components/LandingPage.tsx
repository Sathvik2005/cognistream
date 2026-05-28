import React, { useState } from "react";
import { BrainCircuit, Play, ArrowRight, CheckCircle, GraduationCap, Lock, Key, Users, Layers, MessageSquare, Flame, X, Sun, Moon } from "lucide-react";
import { ScreenType } from "../types";

interface LandingPageProps {
  setScreen: (screen: ScreenType) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setScreen, isDarkMode, toggleDarkMode }) => {
  const [showDemoVideo, setShowDemoVideo] = useState<boolean>(false);

  return (
    <div className={`w-full min-h-screen relative overflow-hidden flex flex-col items-center transition-colors duration-300 ${isDarkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
      
      {/* Absolute Floating Top Navigation/Toggle Zone */}
      <div className="absolute top-6 right-6 z-50 flex items-center space-x-3">
        <button
          onClick={toggleDarkMode}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-2xs ${
            isDarkMode 
              ? "bg-slate-900 border-slate-800 text-amber-500 hover:bg-slate-800" 
              : "bg-white border-slate-200 text-indigo-700 hover:bg-slate-50"
          }`}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Decorative cosmic glowing beams */}
      <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-40 pointer-events-none transition-colors duration-300 ${isDarkMode ? "bg-blue-900/10" : "bg-blue-100/30"}`} />
      <div className={`absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none transition-colors duration-300 ${isDarkMode ? "bg-indigo-900/10" : "bg-indigo-100/30"}`} />
      
      {/* 1. Hero banner section */}
      <section className="relative max-w-5xl mx-auto px-6 pt-20 pb-20 text-center flex flex-col items-center z-10">
        
        {/* Top subtle ribbon */}
        <div className={`inline-flex items-center space-x-2 border px-4 py-1.5 rounded-full mb-8 cursor-pointer group transition-all ${isDarkMode ? "bg-blue-950/20 border-blue-900/70 text-blue-400 hover:bg-blue-950/40" : "bg-blue-50 border-blue-200/50 text-blue-700 hover:bg-blue-100/80"}`}>
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest">
            AI-Powered Cognitive Mastery Suite
          </span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </div>

        {/* Hero title typography */}
        <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight leading-[1.1] mb-6 text-slate-900 dark:text-white">
          Turn Information into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-indigo-600 dark:from-blue-400 dark:via-indigo-400 dark:to-indigo-500 animate-pulse">
            Intuition.
          </span>
        </h1>
        
        <p className={`max-w-2xl text-sm md:text-base tracking-wide leading-relaxed mb-10 font-sans transition-colors duration-300 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
          Accelerate your biological learning state. CogniStream binds Socratic speech dialogues, 
          gorgeous dynamic concepts mapping, and adaptive spaced-repetition neural flashcard pacing 
          into a singular zero-distraction flow control.
        </p>

        {/* Action Call to Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            onClick={() => setScreen("dashboard")}
            className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-xl flex items-center space-x-2 shadow-sm hover:scale-102 transition-all active:scale-98 w-full sm:w-auto justify-center"
          >
            <span>Start Deep Dive</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
          
          <button
            onClick={() => setShowDemoVideo(true)}
            className={`cursor-pointer border bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-sans font-semibold text-xs py-4 px-7 rounded-xl flex items-center space-x-2 transition-all w-full sm:w-auto justify-center shadow-2xs ${isDarkMode ? "border-slate-800" : "border-slate-300"}`}
          >
            <Play className="w-4 h-4 text-blue-500 dark:text-blue-400 fill-blue-500/10" />
            <span>Watch Demo System</span>
          </button>
        </div>

        {/* Institutional Validation Badge lines */}
        <div className="mt-16 text-center">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-550 font-mono font-bold mb-4 text-center">
            Leveraging research methods optimized for elite learning systems
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-slate-500 font-mono text-xs dark:text-slate-400">
            <span className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">⚡ MIT Cognitive Lab</span>
            <span className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">🔬 Stanford Neuroplasticity</span>
            <span className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">📡 Spaced Leibniz Labs</span>
            <span className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors">🧬 Socratic Slices Group</span>
          </div>
        </div>

      </section>

      {/* 2. Bento Feature Matrix */}
      <section className={`border-t border-b w-full py-20 px-6 shadow-2xs transition-colors duration-300 ${isDarkMode ? "bg-slate-900/30 border-slate-850" : "bg-white border-slate-200"}`}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-slate-900 dark:text-white">
              High-Precision Cognitive Toolkit
            </h2>
            <p className="text-xs text-slate-500 font-mono mt-2 animate-pulse">
              Hardware acceleration for the human brain's focus modules
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Box 1: Knowledge Graph (Col span 7) */}
            <div
              className={`md:col-span-7 border p-6 rounded-2xl hover:border-blue-400 hover:shadow-xs transition-all group cursor-pointer ${isDarkMode ? "bg-slate-900/50 border-slate-800 hover:bg-slate-900" : "bg-slate-50/70 border-slate-200/80 hover:bg-white"}`}
              onClick={() => setScreen("knowledge-graph")}
            >
              <div className={`p-3 rounded-xl w-fit mb-4 border ${isDarkMode ? "bg-blue-950/40 border-blue-900/40 text-blue-400" : "bg-blue-50 border-blue-100 text-blue-600"}`}>
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Visual Knowledge Graphs</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase border ${isDarkMode ? "bg-blue-950/50 text-blue-400 border-blue-900/60" : "bg-blue-50 text-blue-700 border-blue-100"}`}>Interactive</span>
              </h3>
              <p className={`text-xs tracking-wide leading-relaxed font-sans ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                Explore custom SVG maps projecting topic correlations. Zoom, inspect, and trace prerequisite paths. Click any concept node to immediately evaluate your mastery levels, and trigger quizzes.
              </p>
            </div>

            {/* Box 2: Feynman Explainer (Col span 5) */}
            <div
              className={`md:col-span-5 border p-6 rounded-2xl hover:border-emerald-400 hover:shadow-xs transition-all group cursor-pointer ${isDarkMode ? "bg-slate-900/50 border-slate-800 hover:bg-slate-900" : "bg-slate-50/70 border-slate-200/80 hover:bg-white"}`}
              onClick={() => setScreen("topic-deep-dive")}
            >
              <div className={`p-3 rounded-xl w-fit mb-4 border ${isDarkMode ? "bg-emerald-950/40 border-emerald-900/40 text-emerald-450" : "bg-emerald-50 border-emerald-100 text-emerald-600"}`}>
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Feynman Explainer</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase border ${isDarkMode ? "bg-emerald-950/50 text-emerald-450 border-emerald-900/60" : "bg-emerald-50 text-emerald-700 border-emerald-100"}`}>Socratic</span>
              </h3>
              <p className={`text-xs tracking-wide leading-relaxed font-sans ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                Deconstruct complicated topics like Quantum Physics into Beginner, Intermediate, or Advanced categories with actual AI prompt translation. Highlighting custom analogies.
              </p>
            </div>

            {/* Box 3: Dynamic quiz (Col span 5) */}
            <div
              className={`md:col-span-5 border p-6 rounded-2xl hover:border-rose-400 hover:shadow-xs transition-all group cursor-pointer ${isDarkMode ? "bg-slate-900/50 border-slate-800 hover:bg-slate-900" : "bg-slate-50/70 border-slate-200/80 hover:bg-white"}`}
              onClick={() => setScreen("quiz")}
            >
              <div className={`p-3 rounded-xl w-fit mb-4 border ${isDarkMode ? "bg-rose-950/40 border-rose-900/40 text-rose-455" : "bg-rose-50 border-rose-100 text-rose-600"}`}>
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Spaced Repetition Quizzes</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase border ${isDarkMode ? "bg-rose-950/50 text-rose-400 border-rose-900/60" : "bg-rose-50 text-rose-700 border-rose-100"}`}>Active</span>
              </h3>
              <p className={`text-xs tracking-wide leading-relaxed font-sans ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                Test biological retention rates using adaptive flashcards quizzes. Grade cards with instant scheduled confidence filters (Again, Hard, Good, Easy) directly altering Leitner spacing tables.
              </p>
            </div>

            {/* Box 4: Zero distraction voice (Col span 7) */}
            <div
              className={`md:col-span-7 border p-6 rounded-2xl hover:border-amber-400 hover:shadow-xs transition-all group cursor-pointer ${isDarkMode ? "bg-slate-900/50 border-slate-800 hover:bg-slate-900" : "bg-slate-50/70 border-slate-200/80 hover:bg-white"}`}
              onClick={() => setScreen("live-voice")}
            >
              <div className={`p-3 rounded-xl w-fit mb-4 border ${isDarkMode ? "bg-amber-950/40 border-amber-900/40 text-amber-400" : "bg-amber-50 border-amber-100 text-amber-600"}`}>
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2 flex items-center justify-between">
                <span>Zero-Distraction Socratic Voice</span>
                <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase border ${isDarkMode ? "bg-amber-950/50 text-amber-450 border-amber-900/60" : "bg-amber-50 text-amber-700 border-amber-100"}`}>Hands Free</span>
              </h3>
              <p className={`text-xs tracking-wide leading-relaxed font-sans ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                Initiate immersive, audibly guided tutoring sessions. Socratic speech synthesis reads topics while real-time web speech recognition lets you respond verbally, prompting prompt evaluation.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Choose your depth: Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-20 w-full z-10 text-center">
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-white tracking-tight">
            Choose Your Learning Depth
          </h2>
          <p className="text-xs text-slate-450 dark:text-slate-500 font-mono mt-2">
            No credit card locked — choose a path to commence exploration
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          
          {/* Card 1: Explorer */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-xl flex flex-col justify-between relative shadow-2xs transition-colors duration-300">
            <div>
              <span className="text-[10px] tracking-wider text-slate-400 dark:text-slate-500 font-mono font-bold uppercase block mb-2">Explorer Tier</span>
              <h3 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-4">Self Learning</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-display font-extrabold text-slate-950 dark:text-white font-mono">$0</span>
                <span className="text-slate-500 dark:text-slate-450 text-xs ml-1 font-mono">/ Free Forever</span>
              </div>
              <ul className="space-y-4 text-xs font-mono text-slate-600 dark:text-slate-350 mb-8 border-t border-slate-100 dark:border-slate-800 pt-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Access core topics studio</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Interactive quantum simulation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Basic local spaced quizzes</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setScreen("dashboard")}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors rounded-lg font-mono text-xs uppercase font-bold border border-slate-200/50 dark:border-slate-700 cursor-pointer text-center"
            >
              Commence Access
            </button>
          </div>

          {/* Card 2: Deep Thinker */}
          <div className="bg-white dark:bg-slate-900 border-2 border-blue-550 p-8 rounded-xl flex flex-col justify-between relative shadow-md transition-colors duration-300">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-[9px] uppercase font-mono font-bold px-3 py-1.5 rounded-full tracking-widest text-white whitespace-nowrap shadow-xs">
              Highly Recommended
            </div>
            <div>
              <span className="text-[10px] tracking-wider text-blue-600 dark:text-blue-400 font-mono font-bold uppercase block mb-1">Deep Thinker</span>
              <h3 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-4">Mastery Access</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-display font-extrabold text-slate-955 dark:text-white font-mono">$19</span>
                <span className="text-slate-500 dark:text-slate-450 text-xs ml-1 font-mono">/ month</span>
              </div>
              <ul className="space-y-4 text-xs font-mono text-slate-600 dark:text-slate-350 mb-8 border-t border-slate-100 dark:border-slate-800 pt-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0" />
                  <span>Unlimited Feynman AI Engine</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0" />
                  <span>Live Socratic Voice Tutor</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0" />
                  <span>Dynamic Spaced Repetition Tables</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0" />
                  <span>Synchronized multi-device logs</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setScreen("dashboard")}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs uppercase font-bold rounded-lg shadow-sm transition-all cursor-pointer text-center"
            >
              Start Free Trial
            </button>
          </div>

          {/* Card 3: Enterprise */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-xl flex flex-col justify-between relative shadow-2xs transition-colors duration-300">
            <div>
              <span className="text-[10px] tracking-wider text-slate-400 dark:text-slate-500 font-mono font-bold uppercase block mb-2">Corporate Group</span>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">Enterprise Hub</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-display font-extrabold text-slate-950 dark:text-white font-mono">$149</span>
                <span className="text-slate-500 dark:text-slate-450 text-xs ml-1 font-mono">/ month</span>
              </div>
              <ul className="space-y-4 text-xs font-mono text-slate-600 dark:text-slate-350 mb-8 border-t border-slate-100 dark:border-slate-800 pt-6">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Dedicated Private Study Tables</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>SLA uptime cognitive endpoints</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                  <span>Custom institutional content packs</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setScreen("dashboard")}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors rounded-lg font-mono text-xs uppercase font-bold border border-slate-200/50 dark:border-slate-700 cursor-pointer text-center"
            >
              Contact Solutions
            </button>
          </div>

        </div>
      </section>

      {/* 4. Playback Demo Modal Overlays */}
      {showDemoVideo && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-[9999] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 p-6 rounded-2xl max-w-2xl w-full relative animate-in zoom-in-95 duration-200 font-sans text-xs shadow-2xl text-slate-800 dark:text-slate-100 text-left">
            <button
              onClick={() => setShowDemoVideo(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-3 flex items-center">
              <Play className="w-4 h-4 text-blue-500 dark:text-blue-405 mr-2" />
              CogniStream Systems Demo
            </h3>
            
            {/* Mock video framework with system descriptions */}
            <div className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl p-8 mb-4 text-center text-slate-600 dark:text-slate-350 space-y-4">
              <BrainCircuit className="w-12 h-12 text-blue-500 dark:text-blue-400 mx-auto animate-bounce" />
              <p className="font-bold text-slate-950 dark:text-white">Simulating Live Core Connection...</p>
              <p className="text-[11px] leading-relaxed max-w-md mx-auto text-slate-605 dark:text-slate-400">
                "Hi Alex, welcome to your Cognitive Dashboard. Spaced repetitive decks are synchronized. You have 118 cards due today. Shall we begin with your priority track: Microservices Security?"
              </p>
              <div className="flex justify-center space-x-1.5 active-voice-pings">
                <span className="w-1.5 h-6 bg-blue-500 rounded animate-[pulse_1s_infinite_100ms]" />
                <span className="w-1.5 h-8 bg-blue-450 rounded animate-[pulse_1s_infinite_200ms]" />
                <span className="w-1.5 h-4 bg-blue-500 rounded animate-[pulse_1s_infinite_300ms]" />
                <span className="w-1.5 h-5 bg-blue-600 rounded animate-[pulse_1s_infinite_400ms]" />
              </div>
            </div>

            <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center leading-relaxed">
              *Microphone permissions must be granted to activate the web speech recognition module for full hands-free controls. Let's begin checking the platform!
            </p>
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  setShowDemoVideo(false);
                  setScreen("dashboard");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold font-mono transition-all uppercase cursor-pointer shadow-xs"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Branding line */}
      <footer className="w-full max-w-5xl mx-auto border-t border-slate-200 dark:border-slate-900 py-10 mt-12 text-center text-xs text-slate-400 dark:text-slate-500 font-mono">
        <p>© {new Date().getFullYear()} CogniStream Labs. Designed to maximize cognitive myelination indices. Fully responsive client-server model.</p>
      </footer>

    </div>
  );
};
