import React, { useState, useEffect } from "react";
import {
  Users,
  Award,
  Sparkles,
  ArrowRight,
  TrendingUp,
  MessageSquare,
  BookmarkCheck,
  Flame,
  Plus
} from "lucide-react";
import { ScreenType, StudyGroup } from "../types";
import { INITIAL_GROUPS, LEADERBOARD } from "../data";

interface CommunitiesProps {
  setScreen: (screen: ScreenType) => void;
  xp: number;
  streak: number;
  selectedGroupId?: string;
  setSelectedGroupId?: (id: string) => void;
}

export const Communities: React.FC<CommunitiesProps> = ({ 
  setScreen, 
  xp, 
  streak,
  selectedGroupId,
  setSelectedGroupId
}) => {
  const [groups, setGroups] = useState<StudyGroup[]>(INITIAL_GROUPS);
  const [activeGroupId, setActiveGroupId] = useState<string>(selectedGroupId || "g-quantum");

  useEffect(() => {
    if (selectedGroupId) {
      setActiveGroupId(selectedGroupId);
    }
  }, [selectedGroupId]);

  const handleGroupSelect = (id: string) => {
    setActiveGroupId(id);
    if (setSelectedGroupId) {
      setSelectedGroupId(id);
    }
  };

  const activeGroup = groups.find((g) => g.id === activeGroupId) || groups[0];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Header heading bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            Collaborative Brain Trust
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 flex items-center">
            Study Clans & Tables
          </h2>
        </div>

        {/* Global Clan Status */}
        <div className="text-[10px] bg-slate-100 border border-slate-200 p-2 rounded-xl text-slate-500 font-mono">
          <span>Active Clan Tables:</span>
          <span className="text-emerald-600 font-bold ml-1">3 Joined</span>
        </div>
      </div>

      {/* Main Grid: My Groups (Left) / Leaderboard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Study Groups List & Details (Col span 7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display font-bold text-sm uppercase text-slate-800">
                My Affiliated Study Tables
              </h3>
              <button
                onClick={() => {
                  const name = prompt("Enter new Socratic study table name:");
                  if (name) {
                    const newG: StudyGroup = {
                      id: String(Date.now()),
                      name,
                      membersCount: 1,
                      activeCards: 20,
                      description: "Custom table formed by Alex for collaborative focus.",
                      category: "General",
                      achievement: "Brain Initiate"
                    };
                    setGroups((prev) => [...prev, newG]);
                  }
                }}
                className="cursor-pointer bg-white hover:bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-[10px] text-blue-600 font-bold flex items-center space-x-1 shadow-3xs"
              >
                <Plus className="w-3 h-3" />
                <span>Form Table</span>
              </button>
            </div>

            {/* List of Joined Groups */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {groups.map((g) => (
                <div
                  key={g.id}
                  onClick={() => handleGroupSelect(g.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col justify-between relative ${
                    activeGroupId === g.id
                      ? "bg-blue-50/70 border-blue-300 shadow-3xs"
                      : "bg-slate-50/50 border-slate-200 hover:border-slate-350"
                  }`}
                >
                  <div className="text-left font-sans">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white text-slate-500 font-mono font-bold border border-slate-200 uppercase">
                      {g.category}
                    </span>
                    <h4 className="font-display font-bold text-xs text-slate-800 mt-2 hover:text-blue-600 leading-snug">
                      {g.name}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between mt-4 text-[10px] text-slate-500 font-mono">
                    <span>👥 {g.membersCount} members</span>
                    <span className="text-blue-600 font-bold">🗂️ {g.activeCards} cards</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Selection Portal */}
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-150 text-left space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <h4 className="text-xs font-bold text-slate-705 font-sans">
                  Active Table Portal: {activeGroup.name}
                </h4>
                <span className="text-[9px] px-2 py-0.5 bg-blue-100 text-blue-700 font-bold rounded-full">
                  🛡️ {activeGroup.achievement}
                </span>
              </div>

              <p className="text-xs text-slate-500 font-sans leading-relaxed tracking-wide">
                {activeGroup.description}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-500 text-[11px]">Next synchronized review: <strong className="text-slate-700">Tomorrow 16:00 UTC</strong></span>
                <button
                  onClick={() => {
                    alert(`Uniting with study table: [${activeGroup.name}] voice lobby. Ready to recite cards.`);
                    setScreen("live-voice");
                  }}
                  className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center space-x-1 shadow-3xs"
                >
                  <span>Connect Voice Lobby</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* SHARED PUBLIC DECKS HUB */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl text-left space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-850 flex items-center">
              <BookmarkCheck className="w-4 h-4 text-emerald-600 mr-2" />
              Shared Spaced Recurrence Decks
            </h4>

            <div className="divide-y divide-slate-100 space-y-1 text-xs">
              
              <div className="flex items-center justify-between py-2.5">
                <div>
                  <span className="text-[10px] text-slate-500 block font-mono">154 cards • Managed by MIT-Alpha</span>
                  <span className="font-semibold text-slate-800">Global Macroeconomics & Game Theory</span>
                </div>
                <button
                  onClick={() => alert("Successfully added [Global Macroeconomics] deck to your dashboard reps.")}
                  className="cursor-pointer text-[10px] text-emerald-650 hover:bg-emerald-50 hover:border-emerald-500 border border-emerald-250 px-3 py-1.5 rounded transition-all font-bold shadow-3xs"
                >
                  Download Deck
                </button>
              </div>

              <div className="flex items-center justify-between py-2.5">
                <div>
                  <span className="text-[10px] text-slate-500 block font-mono">84 cards • Managed by Oxford-Leibniz</span>
                  <span className="font-semibold text-slate-800">Germanic Classical Literature Basics</span>
                </div>
                <button
                  onClick={() => alert("Successfully added [Germanic Literature] deck to your dashboard reps.")}
                  className="cursor-pointer text-[10px] text-emerald-650 hover:bg-emerald-50 hover:border-emerald-500 border border-emerald-250 px-3 py-1.5 rounded transition-all font-bold shadow-3xs"
                >
                  Download Deck
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Right Side: Global Clan Leaderboard (Col span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between text-left space-y-6 shadow-sm">
          <div className="space-y-4">
            
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h3 className="font-display font-bold text-sm uppercase text-slate-800 flex items-center">
                <Award className="w-3.5 h-3.5 text-amber-500 mr-1.5" />
                High-XP Leaderboard
              </h3>
              <span className="text-[9px] text-slate-400 uppercase font-mono tracking-widest font-bold">Week 42</span>
            </div>

            <p className="text-[10.5px] text-slate-500 leading-relaxed font-sans">
              Climb ranks globally by completing active Leitner Spaced card quizzes and maintaining streaks.
            </p>

            {/* User leaderboard grid list */}
            <div className="space-y-3 pt-2">
              {LEADERBOARD.map((usr) => {
                const isMe = usr.name.includes("(You)");
                return (
                  <div
                    key={usr.rank}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-mono transition-transform duration-300 hover:scale-[1.01] ${
                      isMe
                        ? "bg-blue-50/70 border-blue-205 shadow-3xs animate-pulse"
                        : "bg-slate-50/50 border-slate-200"
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      {/* Rank number */}
                      <span className={`text-[10px] font-bold w-4 text-center ${
                        usr.rank === 1 ? "text-amber-550 animate-bounce" : usr.rank === 2 ? "text-slate-450" : "text-slate-400"
                      }`}>
                        #{usr.rank}
                      </span>
                      {/* Avatar Bubble */}
                      <div className={`w-7 h-7 rounded-lg ${usr.avatarColor} flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-3xs`}>
                        {usr.name.substring(0, 2).toUpperCase()}
                      </div>
                      
                      <div className="text-left leading-tight">
                        <span className={`text-[11px] font-semibold block ${isMe ? "text-blue-700 font-bold" : "text-slate-800"}`}>
                          {usr.name}
                        </span>
                        <span className="text-[9px] text-slate-400 leading-none flex items-center mt-0.5">
                          🔥 {usr.streak} days streak
                        </span>
                      </div>
                    </div>

                    <span className={`text-[11px] font-extrabold ${isMe ? "text-blue-700" : "text-slate-600"}`}>
                      {usr.xp.toLocaleString()} XP
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

          <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-200 text-[10px] text-slate-500 leading-relaxed font-sans">
            🏆 Pro-Tip: Voice interactions with the Socratic AI tutor yield <strong className="text-blue-700">20% bonus XP</strong> increments toward weekly leagues metrics!
          </div>

        </div>

      </div>

    </div>
  );
};
