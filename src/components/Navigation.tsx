import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  LayoutDashboard,
  BrainCircuit,
  HelpCircle,
  CalendarCheck,
  LineChart,
  UserCheck,
  TrendingUp,
  Compass,
  MessageSquare,
  Users,
  Sun,
  Moon,
  Search,
  X,
  FileText,
  Layers,
  Award
} from "lucide-react";
import { ScreenType } from "../types";

interface NavigationProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  streak: number;
  xp: number;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onSearchResultSelect?: (category: "topic" | "node" | "clan", id: string) => void;
}

const SEARCH_ITEMS = [
  // Topics
  { id: "quantum-entanglement", label: "Quantum Entanglement", category: "topic" as const, displayCategory: "Topic", subtext: "STEM ➔ Quantum Physics Studio", Icon: BookOpenIcon },
  { id: "neuroplasticity", label: "Neuroplasticity & Focus", category: "topic" as const, displayCategory: "Topic", subtext: "Bio-Sciences ➔ Sensory Gating Studio", Icon: BookOpenIcon },

  // Graph Nodes
  { id: "quantum-physics", label: "Quantum Physics Cluster", category: "node" as const, displayCategory: "Concept Node", subtext: "Socratic Core Concept Node", Icon: BrainCircuitIcon },
  { id: "superposition", label: "Superposition", category: "node" as const, displayCategory: "Concept Node", subtext: "Wave Equation Superposition Mechanics", Icon: BrainCircuitIcon },
  { id: "entanglement", label: "Entanglement Correlation", category: "node" as const, displayCategory: "Concept Node", subtext: "Non-local Entanglement Cluster Node", Icon: BrainCircuitIcon },
  { id: "wave-theory", label: "Wave Mechanics", category: "node" as const, displayCategory: "Concept Node", subtext: "Schrödinger Probability Equations", Icon: BrainCircuitIcon },
  { id: "cryptography", label: "Quantum Crypto", category: "node" as const, displayCategory: "Concept Node", subtext: "Advanced Quantum Network Cryptography", Icon: BrainCircuitIcon },
  { id: "linear-algebra", label: "Linear Algebra Vectors", category: "node" as const, displayCategory: "Concept Node", subtext: "Math Essential Prerequisites", Icon: BrainCircuitIcon },
  { id: "probabilities", label: "Probability Spaces", category: "node" as const, displayCategory: "Concept Node", subtext: "Complex Probability Amplitude Vector Spaces", Icon: BrainCircuitIcon },
  { id: "phenomenology", label: "Phenomenology Basis", category: "node" as const, displayCategory: "Concept Node", subtext: "Philosophy & Measurement Bases", Icon: BrainCircuitIcon },

  // Clans & Groups
  { id: "g-stats", label: "Advanced Statistics & Probability", category: "clan" as const, displayCategory: "Study Clan", subtext: "412 Brain Trust Members Enrolled", Icon: UsersIcon },
  { id: "g-quantum", label: "Quantum Explorers Squad", category: "clan" as const, displayCategory: "Study Clan", subtext: "289 Hive Members Active", Icon: UsersIcon },
  { id: "g-bio", label: "Cognitive Bio-mapping", category: "clan" as const, displayCategory: "Study Clan", subtext: "154 Focus Pacing Legends Enrolled", Icon: UsersIcon }
];

function BookOpenIcon(props: any) {
  return <Compass className={props.className} />;
}
function BrainCircuitIcon(props: any) {
  return <BrainCircuit className={props.className} />;
}
function UsersIcon(props: any) {
  return <Users className={props.className} />;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentScreen,
  setScreen,
  streak,
  xp,
  isDarkMode,
  toggleDarkMode,
  onSearchResultSelect
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { type: "dashboard" as ScreenType, label: "Dashboard", Icon: LayoutDashboard },
    { type: "topic-deep-dive" as ScreenType, label: "Topic Studio", Icon: Compass },
    { type: "knowledge-graph" as ScreenType, label: "Concept Graph", Icon: BrainCircuit },
    { type: "quiz" as ScreenType, label: "Adaptive Quizzes", Icon: HelpCircle },
    { type: "study-plan" as ScreenType, label: "Cognitive Calendar", Icon: CalendarCheck },
    { type: "analytics" as ScreenType, label: "Analytics Hub", Icon: LineChart },
    { type: "communities" as ScreenType, label: "Clans & Tables", Icon: Users },
    { type: "live-voice" as ScreenType, label: "Socratic Live", Icon: MessageSquare },
    { type: "ai-labs" as ScreenType, label: "AI Labs ✨", Icon: Sparkles }
  ];

  // Hotkey integration for Cmd+K and Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Autofocus input
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      setQuery("");
      setHighlightedIndex(0);
    }
  }, [isSearchOpen]);

  // Filter matched results
  const filteredResults = SEARCH_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.subtext.toLowerCase().includes(query.toLowerCase()) ||
    item.displayCategory.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectResult = (item: typeof SEARCH_ITEMS[number]) => {
    setIsSearchOpen(false);
    if (onSearchResultSelect) {
      onSearchResultSelect(item.category, item.id);
    } else {
      // Default fallback routing if handler isn't registered
      if (item.category === "topic") setScreen("topic-deep-dive");
      else if (item.category === "node") setScreen("knowledge-graph");
      else if (item.category === "clan") setScreen("communities");
    }
  };

  const handleQueryKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % Math.max(1, filteredResults.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + filteredResults.length) % Math.max(1, filteredResults.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredResults[highlightedIndex]) {
        handleSelectResult(filteredResults[highlightedIndex]);
      }
    }
  };

  return (
    <header className="sticky top-0 z-[40] w-full border-b border-slate-200 dark:border-slate-850 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs transition-colors duration-300">
      {/* Brand Logo and Title */}
      <div className="flex items-center justify-between w-full md:w-auto shrink-0">
        <div
          onClick={() => setScreen("landing")}
          className="flex items-center space-x-2.5 cursor-pointer select-none group"
        >
          <div className="relative bg-gradient-to-tr from-blue-500 to-indigo-600 p-2 rounded-xl group-hover:scale-105 transition-transform shadow-sm">
            <BrainCircuit className="w-5 h-5 text-white" />
            <div className="absolute inset-0 bg-blue-400 rounded-xl blur-md opacity-25 group-hover:opacity-40 transition-opacity" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-slate-900 dark:text-white tracking-tight flex items-center transition-colors duration-300">
              CogniStream
              <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-450 border border-blue-100 dark:border-blue-900/40 uppercase tracking-widest leading-none">
                v1.2
              </span>
            </h1>
            <p className="text-[10px] text-slate-550 dark:text-slate-400 tracking-wide font-mono transition-colors duration-300">Hands-Free Cognitive Gym</p>
          </div>
        </div>
      </div>

      {/* Modern Compact Cmd+K Search trigger input */}
      <button
        onClick={() => setIsSearchOpen(true)}
        className="flex items-center space-x-2.5 bg-slate-100/75 dark:bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-slate-850 text-slate-450 text-xs w-full max-w-[200px] hover:bg-slate-100 dark:hover:bg-slate-900 cursor-pointer transition-all hover:scale-103"
        title="Trigger search palette (⌘K)"
      >
        <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <span className="flex-1 text-left text-slate-400 font-sans truncate">Quick Search...</span>
        <kbd className="hidden sm:inline-flex px-1 bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded font-mono font-extrabold text-[9px] text-slate-400 shrink-0 leading-none py-0.5 shadow-3xs">
          ⌘K
        </kbd>
      </button>

      {/* Navigation Buttons Strip */}
      <nav className="flex items-center flex-wrap gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1 rounded-xl border border-slate-200/60 dark:border-slate-800/60 transition-colors duration-300">
        {navItems.map((item) => {
          const isActive = currentScreen === item.type;
          const { Icon } = item;
          return (
            <button
              key={item.type}
              onClick={() => setScreen(item.type)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                isActive
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700 shadow-xs font-bold"
                  : "text-slate-650 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50 border border-transparent"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-blue-500" : "text-slate-400 group-hover:text-slate-700"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Stats Block (Streak, XP) & Dark Mode Trigger */}
      <div className="flex items-center space-x-4 shrink-0">
        {/* Dark Mode Slate Switcher */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-705 dark:text-slate-300 shadow-2xs hover:scale-105 transition-all cursor-pointer flex items-center justify-center shrink-0"
          title={isDarkMode ? "Active Light Mode" : "Activate Dark Mode"}
        >
          {isDarkMode ? (
            <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-700 hover:text-indigo-850" />
          )}
        </button>

        {/* Streak */}
        <div className="flex items-center space-x-1.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 px-3 py-1.5 rounded-xl shadow-2xs animate-fade-in" title="Daily study streak">
          <span className="text-base">🔥</span>
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Streak</span>
            <span className="text-xs font-bold text-rose-600 dark:text-rose-400 font-mono leading-none mt-0.5">{streak} Days</span>
          </div>
        </div>

        {/* XP */}
        <div className="flex items-center space-x-1.5 bg-amber-50 dark:bg-amber-955/20 border border-amber-100 dark:border-amber-900/30 px-3 py-1.5 rounded-xl shadow-2xs animate-fade-in" title="Current Brain XP points">
          <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
          <div className="flex flex-col text-left">
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Brain XP</span>
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono leading-none mt-0.5">{xp.toLocaleString()}</span>
          </div>
        </div>

        {/* User profile capsule */}
        <div className="hidden lg:flex items-center space-x-2 border-l border-slate-200 pl-4">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-xs font-bold text-white shadow-xs">
            AL
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[11px] font-semibold text-slate-800">Alex</span>
            <span className="text-[9px] text-emerald-600 font-mono font-bold">Cognitive Master</span>
          </div>
        </div>
      </div>

      {/* Global Cmd+K Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[9990] bg-slate-950/65 backdrop-blur-xs flex items-start justify-center pt-24 px-4 font-sans text-left">
          <div 
            className="absolute inset-0 cursor-default" 
            onClick={() => setIsSearchOpen(false)} 
          />
          
          <div className="relative bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[440px] overflow-hidden animate-fade-in">
            {/* Search Input Box */}
            <div className="flex items-center space-x-3 px-4 py-3.5 border-b border-slate-150 dark:border-slate-850">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type to search topics, graph nodes, study clans..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                onKeyDown={handleQueryKeyDown}
                className="flex-1 bg-transparent border-none text-slate-800 dark:text-slate-150 placeholder-slate-400 focus:outline-none text-xs focus:ring-0"
              />
              <kbd className="hidden sm:inline-flex px-1.5 py-0.5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-[9px] rounded font-bold text-slate-400 shadow-3xs">
                ESC
              </kbd>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="text-slate-400 hover:text-slate-650 p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results matched lists */}
            <div className="flex-1 overflow-y-auto py-2 custom-scrollbar">
              {filteredResults.length > 0 ? (
                <div className="space-y-1">
                  <div className="px-4 py-1 text-[9px] font-mono uppercase font-bold text-slate-450 tracking-wider">
                    Socratic Synthesizer Matched Nodes ({filteredResults.length})
                  </div>
                  {filteredResults.map((item, index) => {
                    const isHighlighted = index === highlightedIndex;
                    const { Icon } = item;
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleSelectResult(item)}
                        onMouseEnter={() => setHighlightedIndex(index)}
                        className={`px-4 py-3 cursor-pointer flex items-center justify-between border-l-2 transition-colors ${
                          isHighlighted
                            ? "bg-blue-50/50 dark:bg-blue-950/20 border-blue-500 text-blue-800 dark:text-blue-300"
                            : "border-transparent text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-950/40"
                        }`}
                      >
                        <div className="flex items-center space-x-3 text-left">
                          <Icon className={`w-4 h-4 shrink-0 ${isHighlighted ? "text-blue-500" : "text-slate-400"}`} />
                          <div>
                            <div className="text-xs font-semibold">{item.label}</div>
                            <div className="text-[10px] text-slate-450 dark:text-slate-500 font-mono mt-0.5">{item.subtext}</div>
                          </div>
                        </div>

                        <span className={`text-[9px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${
                          item.category === "topic"
                            ? "bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900"
                            : item.category === "node"
                            ? "bg-blue-50 text-blue-700 border-blue-105 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900"
                            : "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-450 dark:border-emerald-900"
                        }`}>
                          {item.displayCategory}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 text-center space-y-2">
                  <span className="text-2xl block">🔍</span>
                  <div className="text-xs font-semibold text-slate-450 dark:text-slate-550 font-mono">
                    No nodes or clans matches "{query}"
                  </div>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                    Try searching for core concepts (e.g., superposition, entanglement, neuroplasticity, math or study clans).
                  </p>
                </div>
              )}
            </div>

            {/* Hint footer bar representing hotkeys */}
            <div className="bg-slate-50 dark:bg-slate-950/80 border-t border-slate-150 dark:border-slate-850 px-4 py-2.5 text-[9px] text-slate-400 font-mono flex items-center justify-between">
              <span className="text-[8.5px]">Use Keyboard arrows to navigate, Enter to launch</span>
              <span>CogniStream Global Portal</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
