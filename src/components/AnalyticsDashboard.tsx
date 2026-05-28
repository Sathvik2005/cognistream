import React, { useState } from "react";
import {
  LineChart,
  Activity,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  RotateCcw,
  BookOpen,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { ScreenType, CognitiveGap } from "../types";
import { INITIAL_GAPS } from "../data";

interface AnalyticsDashboardProps {
  setScreen: (screen: ScreenType) => void;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ setScreen }) => {
  const [gaps, setGaps] = useState<CognitiveGap[]>(INITIAL_GAPS);
  const [radialMode, setRadialMode] = useState<"memory" | "precision">("memory");

  // Weekly Focus hour bar dataset
  const weeklyFocusData = [
    { day: "Mon", hours: 2.1, blocks: 3 },
    { day: "Tue", hours: 4.3, blocks: 5 },
    { day: "Wed", hours: 1.5, blocks: 2 },
    { day: "Thu", hours: 3.8, blocks: 4 },
    { day: "Fri", hours: 5.2, blocks: 6 },
    { day: "Sat", hours: 0.8, blocks: 1 },
    { day: "Sun", hours: 2.0, blocks: 2 }
  ];

  // Radial metrics configurations
  const radialProps =
    radialMode === "memory"
      ? { percent: 80, label: "Memory Strength", desc: "Long-term decay protection index", color: "text-emerald-400 stroke-emerald-500" }
      : { percent: 92, label: "Focus Precision", desc: "Average response accuracy during quiz reps", color: "text-indigo-400 stroke-indigo-500" };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Page Heading and Highlights */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            Metacognitive Data Suite
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 flex items-center">
            Progress Analytics
          </h2>
        </div>

        {/* Global Highlight cards */}
        <div className="flex space-x-3 text-xs shrink-0">
          <div className="bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-left shadow-3xs">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Deep Streak</span>
            <span className="font-bold text-emerald-600 text-sm mt-0.5 block">14 Days Max</span>
          </div>
          <div className="bg-white border border-slate-200 px-3.5 py-2 rounded-xl text-left shadow-3xs">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Avg Focus</span>
            <span className="font-bold text-blue-600 text-sm mt-0.5 block">2.8 hrs / day</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Cognitive metrics radial dials & charts */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Memory Strength Radial Indicator dial (Col span 5) */}
        <div className="md:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-between text-center space-y-5 shadow-sm">
          <div className="w-full border-b border-slate-100 pb-2 flex items-center justify-between text-xs text-slate-600">
            <span className="font-bold">Cognitive Strength Core</span>
            <span className="text-[9px] uppercase font-mono text-blue-600">Leitner Filtered</span>
          </div>

          {/* SVG circle radial graph */}
          <div
            onClick={() => setRadialMode((m) => (m === "memory" ? "precision" : "memory"))}
            className="cursor-pointer group flex flex-col items-center justify-center relative p-2"
            title="Click to toggle indicator displays"
          >
            <svg className="w-44 h-44 transform -rotate-90">
              {/* Outer stroke shadow circle */}
              <circle
                cx="88"
                cy="88"
                r="72"
                className="stroke-slate-100 fill-none"
                strokeWidth="8"
               />
               {/* Colored active stroke */}
               <circle
                cx="88"
                cy="88"
                r="72"
                className={`${radialProps.color} fill-none stroke-linecap-round transition-all duration-1000`}
                strokeWidth="10"
                strokeDasharray="452.4"
                strokeDashoffset={452.4 - (452.4 * radialProps.percent) / 100}
               />
            </svg>

            {/* In-circle Typography content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                {radialProps.percent}%
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase mt-1">
                {radialMode === "memory" ? "Strength" : "Accuracy"}
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-tight">{radialProps.label}</h4>
            <p className="text-[10px] text-slate-500 max-w-[240px] leading-relaxed mx-auto">
              {radialProps.desc}. *Click radial circle to toggle diagnostic modes.
            </p>
          </div>
        </div>

        {/* Weekly Focus Pattern bar chart (Col span 7) */}
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between text-xs text-slate-650">
            <span className="font-bold flex items-center text-slate-800">
              <Activity className="w-3.5 h-3.5 text-blue-600 mr-2" />
              Focus Log Pattern (Focused Hours)
            </span>
            <span className="text-[10px] text-slate-400">Last 7 days</span>
          </div>

          {/* Graphical bar chart constructed natively with pure CSS and hover cards */}
          <div className="flex h-44 items-end justify-between px-2 pt-6 pb-2 select-none">
            {weeklyFocusData.map((data, idx) => {
              // Convert hours to percentage bar heights
              const percentHeight = Math.min((data.hours / 6) * 100, 100);
              return (
                <div key={idx} className="flex flex-col items-center flex-1 space-y-2 group">
                  <div className="relative w-full flex justify-center">
                    {/* Floating tooltips */}
                    <div className="absolute bottom-full mb-1 bg-slate-900 text-white text-[9px] font-mono px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 shadow-md pointer-events-none">
                      {data.hours}h ({data.blocks} blocks)
                    </div>
                    {/* The Bar */}
                    <div
                      className="w-5 sm:w-6 bg-gradient-to-t from-blue-600 to-blue-400 hover:from-cyan-500 hover:to-cyan-400 rounded-md transition-all duration-550 shadow-3xs group-hover:shadow-[0_0_12px_rgba(34,211,238,0.4)]"
                      style={{ height: `${percentHeight}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold">{data.day}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-450 border-t border-slate-100 pt-3">
            <span>Core Target focus: 3.0 hrs / day</span>
            <span className="text-emerald-600 font-semibold flex items-center">
              ● Focus Target Achieved 4/7 Days
            </span>
          </div>
        </div>

      </div>

      {/* 2. Cognitive Gaps weakness detection database section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" />
            <span className="font-display font-semibold text-sm uppercase text-slate-800 tracking-tight">
              Metacognitive Weakness Detection & Gaps Matrix
            </span>
          </div>
          <span className="text-[10px] text-slate-450">Leitner analysis decay flags</span>
        </div>

        {/* Diagnostic Gaps Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] text-slate-400 uppercase tracking-wider text-left">
                <th className="pb-2.5 font-bold">Concept Flag</th>
                <th className="pb-2.5 font-bold">Calculated Strength</th>
                <th className="pb-2.5 font-bold">Criticality Rating</th>
                <th className="pb-2.5 font-bold text-right text-slate-400" style={{ width: "320px" }}>Suggested Materials Remediation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans">
              {gaps.map((gap) => (
                <tr key={gap.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 text-slate-800 font-semibold text-left">{gap.concept}</td>
                  <td className="py-3 text-left animate-fade-in">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-bold text-slate-500 w-8">{gap.strength}%</span>
                      <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${gap.strength < 30 ? "bg-rose-500" : "bg-amber-500"}`}
                          style={{ width: `${gap.strength}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-left">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      gap.criticality === "High"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      {gap.criticality}
                    </span>
                  </td>
                  <td className="py-3 text-right text-slate-500 font-sans tracking-wide">
                    <div className="flex items-center justify-end space-x-1.5">
                      <span className="text-[11px] font-mono leading-tight text-slate-500">{gap.materials}</span>
                      <button
                        onClick={() => {
                          // Redirect to our default physics detailed explainer!
                          setScreen("topic-deep-dive");
                        }}
                        className="p-1 text-blue-600 hover:text-blue-700 transition-colors shrink-0"
                        title="Open study session"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
