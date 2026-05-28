import React, { useState } from "react";
import {
  Sparkles,
  Flame,
  LayoutDashboard,
  Brain,
  Award,
  Activity,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  BookOpen,
  Timer,
  Plus,
  Edit2,
  Check
} from "lucide-react";
import { ScreenType } from "../types";
import { INITIAL_TRACKS, MOTIVATIONAL_QUOTES } from "../data";

interface DashboardProps {
  setScreen: (screen: ScreenType) => void;
  streak: number;
  xp: number;
  onSelectTrackTopic?: (topicId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setScreen, streak, xp, onSelectTrackTopic }) => {
  const [quoteIndex, setQuoteIndex] = useState<number>(0);
  const currentQuote = MOTIVATIONAL_QUOTES[quoteIndex];

  // Daily Study Hour tracker persistent state
  const [studyMinutes, setStudyMinutes] = useState<number>(() => {
    const saved = localStorage.getItem("cognistream-study-minutes");
    return saved ? parseInt(saved, 10) : 45;
  });
  const [dailyGoal, setDailyGoal] = useState<number>(() => {
    const saved = localStorage.getItem("cognistream-study-goal");
    return saved ? parseInt(saved, 10) : 60;
  });
  const [isEditingGoal, setIsEditingGoal] = useState<boolean>(false);
  const [tempGoal, setTempGoal] = useState<string>(String(dailyGoal));

  const handleAddMinutes = (mins: number) => {
    const nextVal = studyMinutes + mins;
    setStudyMinutes(nextVal);
    localStorage.setItem("cognistream-study-minutes", String(nextVal));

    // Dynamic confetti trigger if goal is accomplished!
    if (nextVal >= dailyGoal && studyMinutes < dailyGoal) {
      import("canvas-confetti").then((module) => {
        const confettiObj = module.default;
        confettiObj({
          particleCount: 120,
          spread: 85,
          origin: { y: 0.6 },
          zIndex: 9999,
        });
      });
    }
  };

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(tempGoal, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setDailyGoal(parsed);
      localStorage.setItem("cognistream-study-goal", String(parsed));
      setIsEditingGoal(false);
    }
  };

  // Simulated activity heatmap for the past 4 weeks (7 days each)
  const heatmapData = [
    [3, 0, 2, 4, 3, 1, 0],
    [2, 4, 1, 3, 5, 2, 4],
    [5, 2, 4, 0, 3, 4, 1],
    [4, 3, 5, 4, 2, 3, 4] // current week containing today
  ];

  const rotateQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };


  const dashboardStats = [
    { label: "Topics Mastered", value: "42", desc: "Across 4 active tracks", Icon: Award, color: "text-amber-600 border-amber-200 bg-amber-50 shadow-2xs" },
    { label: "Retention Rate", value: "92%", desc: "+1.2% this current week", Icon: Activity, color: "text-emerald-700 border-emerald-200 bg-emerald-50 shadow-2xs" },
    { label: "Cards Due Today", value: "118", desc: "Leitner Spaced repetitions", Icon: Brain, color: "text-rose-700 border-rose-200 bg-rose-50 shadow-2xs" }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans">
      
      {/* 1. Header / Welcome Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">
            Welcome back, <span className="text-blue-600 font-bold">Alex!</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            "The brain upgrades itself in focus. The body consolidates in sleep."
          </p>
        </div>

        {/* Dynamic motivation banner */}
        <div className="flex items-center space-x-3 bg-white border border-slate-200 p-3 rounded-xl max-w-md select-none shadow-2xs">
          <Lightbulb className="w-4 h-4 text-amber-500 animate-bounce shrink-0" />
          <div className="text-[11px] leading-tight flex-1 font-mono text-slate-600">
            "{currentQuote}"
          </div>
          <button
            onClick={rotateQuote}
            className="text-[10px] text-blue-600 hover:text-blue-700 underline font-semibold shrink-0 cursor-pointer"
          >
            Rotate
          </button>
        </div>
      </div>

      {/* 2. Numeric Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dashboardStats.map((stat, i) => {
          const { Icon } = stat;
          return (
            <div key={i} className={`border p-4 rounded-xl flex items-center space-x-4 ${stat.color}`}>
              <div className="p-2.5 bg-white rounded-xl shadow-3xs border border-slate-100">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl font-bold tracking-tight text-slate-950 leading-none">
                  {stat.value}
                </span>
                <span className="text-[11px] font-semibold text-slate-700 mt-1 leading-none">{stat.label}</span>
                <span className="text-[9px] text-slate-400 mt-1 leading-none">{stat.desc}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Main Workspace Row (Left: Tracks + Heatmap, Right: AI priority recommendations) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Learning Tracks Module (Col span 8) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display font-bold text-sm text-slate-900 flex items-center">
              <BookOpen className="w-4 h-4 text-blue-600 mr-1.5" />
              Active Cognitive Learning Tracks
            </h3>
            <span className="text-[10px] text-slate-400 font-mono font-bold">4 total streams</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INITIAL_TRACKS.map((track) => (
              <div
                key={track.id}
                className="bg-slate-55/40 border border-slate-200 p-4 rounded-xl flex flex-col justify-between hover:border-blue-400 hover:bg-white hover:shadow-2xs transition-all duration-350"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/40 capitalize font-mono">
                      {track.category}
                    </span>
                    <span className="text-[10px] text-blue-600 font-bold">{track.progress}%</span>
                  </div>
                  <h4 className="font-display font-medium text-xs text-slate-900 mb-4 tracking-tight leading-snug">
                    {track.title}
                  </h4>
                </div>

                <div className="space-y-3">
                  {/* Progress Line */}
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden border border-slate-200/10">
                    <div
                      className={`h-full bg-gradient-to-r ${track.color}`}
                      style={{ width: `${track.progress}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>{track.mastered}/{track.totalTopics} mastered</span>
                    <button
                      onClick={() => {
                        // Redirect user to topic studio deep dive!
                        if (track.id === "cognitive-neuroscience") {
                          setScreen("topic-deep-dive");
                        } else {
                          setScreen("topic-deep-dive");
                        }
                      }}
                      className="text-blue-600 hover:text-blue-700 flex items-center space-x-1 cursor-pointer font-bold"
                    >
                      <span>Study</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Heatmap (Cognitive Momentum) */}
          <div className="border-t border-slate-200/80 pt-6">
            <div className="flex items-center justify-between mb-3 text-xs text-slate-700">
              <span className="font-semibold flex items-center text-slate-900">
                <Activity className="w-3.5 h-3.5 text-blue-600 mr-1.5" />
                Cognitive Momentum Calendar
              </span>
              <span className="text-[10px] text-slate-500 font-medium">🔥 Current Streak: {streak} days</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between overflow-x-auto gap-2 shadow-2xs">
              <div className="flex flex-col text-[10px] text-slate-400 font-bold space-y-1 pr-2 font-mono">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              <div className="flex flex-1 items-center justify-around gap-1.5 min-w-[300px]">
                {heatmapData.map((week, wIndex) => (
                  <div key={wIndex} className="flex flex-col gap-1.5 items-center">
                    <span className="text-[9px] text-slate-400 mb-1 font-mono">W{wIndex + 1}</span>
                    {week.map((val, dIndex) => {
                      // Intensities
                      let color = "bg-slate-50 border-slate-200/40 text-transparent";
                      if (val === 1) color = "bg-blue-50 border-blue-100 text-blue-600";
                      else if (val === 2) color = "bg-blue-100 border-blue-200/80 text-blue-700";
                      else if (val === 3) color = "bg-blue-200 border-blue-300 text-blue-800";
                      else if (val >= 4) color = "bg-blue-600 border-blue-500 text-white shadow-2xs";

                      return (
                        <div
                          key={dIndex}
                          className={`w-5 h-5 rounded-md border flex items-center justify-center text-[8px] font-bold font-mono transition-transform duration-305 hover:scale-110 cursor-pointer ${color}`}
                          title={`Week ${wIndex+1} Day ${dIndex+1}: ${val} focus blocks`}
                        >
                          {val > 0 ? val : ""}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="hidden sm:flex flex-col text-[10px] text-slate-500 pl-4 border-l border-slate-200 gap-1 shrink-0 font-sans">
                <div className="flex items-center space-x-1.5">
                  <div className="w-3.5 h-3.5 bg-slate-50 rounded border border-slate-200" />
                  <span>Skipped</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <div className="w-3.5 h-3.5 bg-blue-100 rounded border border-blue-200" />
                  <span>1-2 Blocks</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <div className="w-3.5 h-3.5 bg-blue-600 rounded border border-blue-500" />
                  <span>3+ Blocks</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Priority AI Alerts (Col span 4) */}
        <div className="lg:col-span-4 space-y-4">

          {/* Daily Study Hour Tracker (Dynamic Visual Ring card) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm text-left space-y-4 relative overflow-hidden transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-blue-50 dark:bg-blue-950/40 rounded-lg text-blue-600 dark:text-blue-400">
                  <Timer className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 uppercase tracking-wider font-mono">
                    Daily Study Hour
                  </h4>
                  <p className="text-[10px] text-slate-450 dark:text-slate-550 font-mono">Real-time Gated Tracker</p>
                </div>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                studyMinutes >= dailyGoal
                  ? "bg-emerald-50 border-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-400"
                  : "bg-blue-50 border-blue-100 text-blue-700 dark:bg-blue-950/40 dark:border-blue-900 dark:text-blue-400"
              }`}>
                {studyMinutes >= dailyGoal ? "👑 COMPLETED" : "🚀 ACTIVE"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              {/* Circular Progress Ring */}
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                  {/* Background Track circle */}
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    className="stroke-slate-100 dark:stroke-slate-800"
                    strokeWidth="7"
                    fill="transparent"
                  />
                  {/* Foreground progress circle */}
                  <circle
                    cx="48"
                    cy="48"
                    r="38"
                    stroke="url(#progressGradient)"
                    strokeWidth="7"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 38}
                    strokeDashoffset={2 * Math.PI * 38 - (Math.min(100, (studyMinutes / dailyGoal) * 100) / 100) * (2 * Math.PI * 38)}
                    strokeLinecap="round"
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-sm font-extrabold font-mono text-slate-850 dark:text-slate-150 leading-none">
                    {Math.round((studyMinutes / dailyGoal) * 100)}%
                  </span>
                  <span className="text-[8px] uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-1 leading-none font-mono">
                    Done
                  </span>
                </div>
              </div>

              {/* Stats & Interactive control button actions */}
              <div className="flex-1 space-y-2.5">
                <div className="text-left leading-tight">
                  <div className="text-xs font-semibold text-slate-850 dark:text-slate-200">
                    {studyMinutes} min logged
                  </div>
                  <div className="text-[10px] text-slate-450 dark:text-slate-550 mt-0.5">
                    Target: {dailyGoal} min today
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAddMinutes(15)}
                    className="flex-1 py-1.5 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-950 border border-blue-150 dark:border-blue-800 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center space-x-1 cursor-pointer transition-all active:scale-95 shadow-3xs"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+15m</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsEditingGoal(!isEditingGoal);
                      setTempGoal(String(dailyGoal));
                    }}
                    className="py-1.5 px-2 bg-slate-50 hover:bg-slate-100 text-slate-650 dark:bg-slate-950/60 dark:text-slate-350 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-bold flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow-3xs"
                    title="Change focus goal target"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Target Editing Slider Input Area */}
            {isEditingGoal && (
              <form onSubmit={handleSaveGoal} className="bg-slate-50 dark:bg-slate-950/70 p-3 rounded-xl border border-slate-150 dark:border-slate-850 space-y-2.5 animate-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>SELECT FOCUS TARGET</span>
                  <span className="font-bold">{tempGoal} minutes</span>
                </div>
                
                {/* Visual Preset Buttons */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[30, 45, 60, 90].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTempGoal(String(preset))}
                      className={`py-1 rounded text-[10px] font-mono leading-none border transition-all cursor-pointer ${
                        String(preset) === tempGoal
                          ? "bg-blue-600 border-blue-500 text-white font-bold"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400"
                      }`}
                    >
                      {preset}m
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="15"
                    max="240"
                    step="15"
                    value={tempGoal}
                    onChange={(e) => setTempGoal(e.target.value)}
                    className="flex-1 cursor-pointer h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none"
                  />
                  <button
                    type="submit"
                    className="p-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* AI Advisor alert */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center bg-blue-50 border border-blue-150 text-[9px] font-bold rounded-full px-2.5 py-1 text-blue-700">
                <Sparkles className="w-3 h-3 text-blue-600 mr-1" />
                AI Suggested Priority
              </span>
              <span className="text-[10px] text-rose-600 font-bold tracking-widest animate-pulse font-mono">CRITICAL DUE</span>
            </div>

            <h4 className="font-display font-bold text-sm text-slate-900 tracking-tight leading-snug mb-2 uppercase">
              Quantum Entanglement: Particle Spin Correlation
            </h4>

            <p className="text-xs text-slate-600 leading-relaxed tracking-wide mb-4 text-left font-sans">
              Alex, your Leitner scheduling matrix indicates that your retention indices for <strong className="font-semibold text-slate-800">Spatial Separation</strong> are decaying. This concept has a <strong className="font-semibold text-slate-800">45% probability gap</strong> in today's forecasting curve. Undergo evaluation now.
            </p>

            <div className="border border-slate-200 bg-slate-50 p-3 rounded-lg mb-4 text-xs font-mono text-slate-700">
              <div className="flex justify-between mb-1 text-[10px] text-slate-400 font-bold">
                <span>RECALL FORECAST</span>
                <span>DECAY LEVEL</span>
              </div>
              <div className="flex items-center justify-between text-rose-600">
                <span className="font-bold flex items-center">
                  📉 42% Strength
                </span>
                <span className="font-bold uppercase tracking-wider text-[11px]">Hard</span>
              </div>
            </div>

            <button
              onClick={() => setScreen("topic-deep-dive")}
              className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
            >
              <span>Initiate Deep Review</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          {/* Quick Stats list */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 text-left shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-2 flex items-center justify-between">
              <span>Metacognitive Index</span>
              <TrendingUp className="w-3.5 h-3.5 text-blue-600" />
            </h4>
            
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 mb-1 font-sans font-medium">
                  <span>Chemical Focus (estimated)</span>
                  <span className="text-emerald-600 font-bold font-mono text-[10px]">High</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: "80%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-600 mb-1 font-sans font-medium">
                  <span>Cognitive Speed</span>
                  <span className="text-blue-600 font-bold font-mono text-[10px]">1.2s avg</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: "95%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-600 mb-1 font-sans font-medium">
                  <span>Myelination Rating</span>
                  <span className="text-amber-600 font-bold font-mono text-[10px]">Optimal</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: "70%" }} />
                </div>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-500 font-mono leading-relaxed mt-2 p-2.5 bg-slate-50 border border-slate-200/80 rounded">
              💡 Tip: Stating <strong className="text-slate-700">"Read context"</strong> out loud anytime allows your virtual synthesizer tutor to narrate underlying educational documentation.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
