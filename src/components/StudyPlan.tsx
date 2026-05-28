import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Plus,
  Compass,
  CheckCircle,
  Lightbulb,
  AlertCircle
} from "lucide-react";
import { ScreenType, TimelineBlock } from "../types";
import { INITIAL_TIMELINE } from "../data";

interface StudyPlanProps {
  setScreen: (screen: ScreenType) => void;
}

export const StudyPlan: React.FC<StudyPlanProps> = ({ setScreen }) => {
  const [timeline, setTimeline] = useState<TimelineBlock[]>(INITIAL_TIMELINE);
  const [selectedDay, setSelectedDay] = useState<string>("Mon");
  const [activeTab, setActiveTab] = useState<"Day" | "Week" | "Month">("Week");

  // Toggle completion status of schedule blocks
  const toggleBlockStatus = (id: string) => {
    setTimeline((prev) =>
      prev.map((block) => {
        if (block.id !== id) return block;

        let nextStatus: "Completed" | "Upcoming" | "In-Progress" = "Upcoming";
        let nextColor = "";
        
        if (block.status === "Upcoming") {
          nextStatus = "In-Progress";
          nextColor = "bg-amber-50/60 border-amber-300 text-amber-800";
        } else if (block.status === "In-Progress") {
          nextStatus = "Completed";
          nextColor = "bg-emerald-50/60 border-emerald-300 text-emerald-800";
        } else {
          nextStatus = "Upcoming";
          nextColor = "bg-white border-slate-200 text-slate-500 hover:bg-slate-50";
        }

        return {
          ...block,
          status: nextStatus,
          color: nextColor
        };
      })
    );
  };

  const filteredTimeline = timeline.filter((t) => t.day === selectedDay);

  const daysList = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Page header and calendar toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-705 bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            Mastery Scheduler
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 tracking-tight flex items-center">
            Your Path to Mastery
          </h2>
        </div>

        {/* Tab selector */}
        <div className="flex bg-slate-100 border border-slate-200 p-1 rounded-xl">
          {(["Day", "Week", "Month"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`cursor-pointer px-3.5 py-1.5 rounded-lg text-xs leading-none transition-all ${
                activeTab === tab
                  ? "bg-blue-600 text-white font-semibold shadow-3xs"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Days Selection Strip */}
      <div className="flex items-center justify-between gap-1 border-b border-slate-200 pb-3 overflow-x-auto">
        <div className="flex space-x-1.5">
          {daysList.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`cursor-pointer px-4 py-2.5 rounded-lg text-xs tracking-tight font-bold transition-all ${
                selectedDay === d
                  ? "bg-blue-50 text-blue-700 border border-blue-200 font-bold shadow-3xs"
                  : "bg-white border border-slate-200 text-slate-500 hover:text-slate-800"
              }`}
            >
              {d === "Mon" ? "📅 Mon" : d}
            </button>
          ))}
        </div>
        <span className="text-[10px] text-slate-450 uppercase font-bold shrink-0 font-mono">Oct 21 - Oct 27, 2026</span>
      </div>

      {/* Main Grid: Scheduler Timelines (Left) / AI insights panel (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Day Scheduler Blocks Column (Col span 8) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display font-bold text-sm text-slate-800">
              {selectedDay}day Focus Allocation
            </h3>
            <button
              onClick={() => {
                const title = prompt("Enter new review block title:");
                if (title) {
                  const newB: TimelineBlock = {
                    id: String(Date.now()),
                    title,
                    duration: "45 min",
                    startTime: "11:00",
                    day: selectedDay,
                    category: "Manual",
                    status: "Upcoming",
                    color: "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                  };
                  setTimeline((prev) => [...prev, newB]);
                }
              }}
              className="cursor-pointer bg-slate-50 hover:bg-slate-100 border border-slate-205 px-3 py-1.5 rounded-lg text-[10px] text-blue-600 font-bold flex items-center space-x-1 shadow-3xs"
            >
              <Plus className="w-3 h-3" />
              <span>Block Node</span>
            </button>
          </div>

          {filteredTimeline.length === 0 ? (
            <div className="py-20 text-center text-xs text-slate-450 space-y-2">
              <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
              <p>No study blocks configured for this día.</p>
              <p className="text-[10px]">Adjust tabs or click "Block Node" to allocate review triggers manually.</p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[10px] text-slate-450 italic mb-2">
                *Tip: Click any timeline box block below to cycle its state (Upcoming ➜ In-Progress ➜ Completed) actively.
              </p>

              {filteredTimeline.map((block) => (
                <div
                  key={block.id}
                  onClick={() => toggleBlockStatus(block.id)}
                  className={`border-l-4 p-4 rounded-r-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:scale-[1.01] transition-transform select-none cursor-pointer shadow-3xs ${block.color}`}
                >
                  <div className="flex items-start space-x-3.5">
                    <span className="p-2 rounded bg-slate-100 text-[10px] font-bold tracking-tight text-slate-700 font-mono shrink-0">
                      {block.startTime}
                    </span>
                    <div className="text-left font-sans">
                      <h4 className="text-xs font-bold text-slate-955">{block.title}</h4>
                      <div className="flex items-center space-x-2.5 mt-1">
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-bold font-mono">
                          {block.category}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {block.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 self-start sm:self-center">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase font-mono ${
                      block.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : block.status === "In-Progress"
                        ? "bg-amber-50 text-amber-700 border border-amber-250"
                        : "bg-slate-50 text-slate-400 border border-slate-200"
                    }`}>
                      {block.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Right Side Panel: AI circadian planning advice (Col span 4) */}
        <div className="lg:col-span-4 space-y-4 text-left">
          
          {/* Circadian advisors */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-800 flex items-center border-b border-slate-100 pb-2 font-mono">
              <Sparkles className="w-4 h-4 text-blue-605 mr-2 animate-pulse" />
              AI Planning Insights
            </h4>

            <div className="space-y-4 text-xs font-sans">
              
              <div className="flex items-start space-x-2.5">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800">Chemical Memory Peak</span>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Basal forebrain release calculations indicate your peak attention threshold today is between **09:30 AM and 11:15 AM**. We recommend scheduling hard math sequences there.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-800">Pruning Risk Highlighted</span>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Heisenberg uncertainty concepts remain unstudied for 4 days. Expected recall strength drops to **24% tomorrow** unless a Spaced Rep Quiz is triggered.
                  </p>
                </div>
              </div>

            </div>

            <button
              onClick={() => setScreen("quiz")}
              className="w-full text-center py-2.5 bg-blue-605 hover:bg-blue-700 text-white font-bold rounded-lg text-[10px] uppercase tracking-wider transition-all cursor-pointer shadow-3xs"
            >
              Trigger Prevention Quiz
            </button>
          </div>

          {/* Mastery milestones achievements */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-805 border-b border-slate-100 pb-2 font-mono">
              Mastery Milestones
            </h4>

            <div className="space-y-3.5 text-xs font-sans">
              
              <div>
                <div className="flex justify-between text-[11px] text-slate-650 mb-1">
                  <span>Quantum Spin Dynamics</span>
                  <span className="text-emerald-600 font-bold">100% Locked</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 animate-pulse" style={{ width: "100%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-650 mb-1">
                  <span>Acetylcholine spotlight review</span>
                  <span className="text-blue-600 font-bold">60% Mastered</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: "60%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-650 mb-1">
                  <span>Continuous distribution matrix</span>
                  <span className="text-amber-600 font-bold">12% Commenced</span>
                </div>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: "12%" }} />
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
