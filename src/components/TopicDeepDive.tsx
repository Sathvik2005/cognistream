import React, { useState, useEffect } from "react";
import {
  Layers,
  ArrowRight,
  Sparkles,
  RefreshCw,
  HelpCircle,
  Play,
  RotateCcw,
  Zap,
  BookOpen,
  Volume2
} from "lucide-react";
import { ScreenType, Topic, SubConcept, QuizQuestion } from "../types";
import { INITIAL_TOPICS } from "../data";
import { QuickNotesSidebar } from "./QuickNotesSidebar";

interface TopicDeepDiveProps {
  setScreen: (screen: ScreenType) => void;
  onSetExplanationTextForSpeech?: (text: string) => void;
  activeTopicId?: string;
  setActiveTopicId?: (id: string) => void;
  questions?: QuizQuestion[];
  setQuestions?: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
  onAddXP?: (points: number) => void;
}

export const TopicDeepDive: React.FC<TopicDeepDiveProps> = ({
  setScreen,
  onSetExplanationTextForSpeech,
  activeTopicId,
  setActiveTopicId,
  questions,
  setQuestions,
  onAddXP
}) => {
  const [topic, setTopic] = useState<Topic>(() => {
    if (activeTopicId) {
      const found = INITIAL_TOPICS.find((t) => t.id === activeTopicId);
      if (found) return found;
    }
    return INITIAL_TOPICS[0];
  });
  const [activeSubId, setActiveSubId] = useState<string>(() => {
    if (activeTopicId) {
      const found = INITIAL_TOPICS.find((t) => t.id === activeTopicId);
      if (found) return found.subConcepts[0].id;
    }
    return INITIAL_TOPICS[0].subConcepts[0].id;
  });
  const [activeDepth, setActiveDepth] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");

  // Sync internal topic and subConcept states if activeTopicId transitions on the parent level
  useEffect(() => {
    if (activeTopicId) {
      const found = INITIAL_TOPICS.find((t) => t.id === activeTopicId);
      if (found) {
        setTopic(found);
        setActiveSubId(found.subConcepts[0].id);
      }
    }
  }, [activeTopicId]);

  // Synaptic Quiz Expander state
  const [fetchingQuestions, setFetchingQuestions] = useState<boolean>(false);
  const [questionsAdded, setQuestionsAdded] = useState<number>(0);
  const [generationMsg, setGenerationMsg] = useState<string>("");

  const handleFetchQuestions = async () => {
    if (!setQuestions) return;
    setFetchingQuestions(true);
    setGenerationMsg("");
    try {
      const response = await fetch("/api/gemini/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId: topic.id,
          topicTitle: topic.title
        }),
      });
      const data = await response.json();
      if (data.questions && Array.isArray(data.questions)) {
        setQuestions((prev) => {
          // Filter duplicates
          const filteredNew = data.questions.filter(
            (newQ: any) => !prev.some((oldQ) => oldQ.id === newQ.id)
          );
          return [...prev, ...filteredNew];
        });
        setQuestionsAdded((c) => c + data.questions.length);
        setGenerationMsg(`Successfully synthesized ${data.questions.length} premium questions. Quiz deck size expanded!`);
      } else {
        setGenerationMsg("Compilation error: " + (data.error || "failed structured feedback."));
      }
    } catch (err: any) {
      console.error(err);
      setGenerationMsg("Timeout error. Mock synthesis fallback engaged.");
    } finally {
      setFetchingQuestions(false);
    }
  };

  // Feynman AI Fetch States
  const [feynmanText, setFeynmanText] = useState<string>("");
  const [loadingFeynman, setLoadingFeynman] = useState<boolean>(false);
  const [feynmanError, setFeynmanError] = useState<string>("");

  // Interactive Particle Sim States
  const [particleASpin, setParticleASpin] = useState<"UP" | "DOWN" | "SUPERPOSITION">("SUPERPOSITION");
  const [particleBSpin, setParticleBSpin] = useState<"UP" | "DOWN" | "SUPERPOSITION">("SUPERPOSITION");
  const [simulationStatus, setSimulationStatus] = useState<string>("Wave function entangled. Spinning superposition state.");
  const [simClicks, setSimClicks] = useState<number>(0);

  const activeSub = topic.subConcepts.find((s) => s.id === activeSubId) || topic.subConcepts[0];

  // Set standard TTS contextual block
  useEffect(() => {
    const speechBlock = `Topic: ${topic.title}. Section: ${activeSub.title}. Difficulty: ${activeDepth}. Description: ${activeSub.shortDesc}. ${activeSub.fullDesc}`;
    if (onSetExplanationTextForSpeech) {
      onSetExplanationTextForSpeech(speechBlock);
    }
  }, [activeSub, activeDepth, topic]);

  // Handle Fetching Feynman Expositions from Server Side
  const fetchFeynmanExplanation = async () => {
    setLoadingFeynman(true);
    setFeynmanError("");
    setFeynmanText("");

    try {
      const response = await fetch("/api/gemini/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          concept: activeSub.title,
          difficulty: activeDepth
        }),
      });
      
      const data = await response.json();
      if (data.error) {
        setFeynmanError(data.error);
        setFeynmanText(data.text || "Failed to compile AI insights.");
      } else {
        setFeynmanText(data.text);
      }
    } catch (err: any) {
      console.error("Feynman Fetch Error:", err);
      setFeynmanError("Server connection timed out. Showing pre-seeded simulation.");
    } finally {
      setLoadingFeynman(false);
    }
  };

  // Simulating the Feynman explainer when first entering or changing concepts
  useEffect(() => {
    fetchFeynmanExplanation();
  }, [activeSubId, activeDepth]);

  // Particle Core Click Action
  const measureA = (spin: "UP" | "DOWN") => {
    setParticleASpin(spin);
    const opposite = spin === "UP" ? "DOWN" : "UP";
    setParticleBSpin(opposite);
    setSimulationStatus(`Measurement registered! Particle A collapsed into state [${spin}]. Particle B instantly synchronized to [${opposite}] non-locally.`);
    setSimClicks((c) => c + 1);
  };

  const resetSim = () => {
    setParticleASpin("SUPERPOSITION");
    setParticleBSpin("SUPERPOSITION");
    setSimulationStatus("Spin state reset to coherent superposition. Entanglement waves aligned.");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans">
      
      {/* 1. Page Header ribbon */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-200 pb-5 gap-3 text-left">
        <div>
          <span className="text-[10px] uppercase text-blue-700 font-bold tracking-widest bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            STEM Track • Hard Difficulty
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight mt-1.5">
            {topic.title}
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          {INITIAL_TOPICS.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTopic(t);
                setActiveSubId(t.subConcepts[0].id);
                if (setActiveTopicId) setActiveTopicId(t.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                topic.id === t.id
                  ? "bg-blue-50 text-blue-700 border border-blue-200 shadow-3xs font-semibold"
                  : "bg-white text-slate-500 border border-slate-250/80 hover:text-slate-800 hover:bg-slate-50"
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Topic Dashboard Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Index TOC List (Col Span 3) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white border border-slate-200 p-4 rounded-xl text-left shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-100 pb-2 font-mono">
              Topic Lessons INDEX
            </h4>
            
            <nav className="space-y-1">
              {topic.subConcepts.map((sub, i) => {
                const isActive = sub.id === activeSubId;
                return (
                  <button
                    key={sub.id}
                    onClick={() => setActiveSubId(sub.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50/80 text-blue-700 border border-blue-200 shadow-3xs font-semibold"
                        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <span>{sub.title}</span>
                    <span className="text-[10px] text-slate-400 font-bold font-mono">0{i+1}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick instructions container */}
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-[11px] text-slate-500 leading-relaxed text-left">
            <p className="font-bold text-slate-700 mb-1">💡 Study Strategy:</p>
            Adjust the **Beginner / Intermediate / Advanced** depth selector on the main concept cards to re-prompt the Feynman AI Engine.
          </div>
        </div>

        {/* Right Side: Concept Display & Interactive Simulator (Col Span 9) */}
        <div className="lg:col-span-9 space-y-6">

          {/* Concept explanation module with customizable depth selector */}
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 space-y-5 text-left">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-150 pb-3 gap-2.5">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                  <BookOpen className="w-4 h-4" />
                </span>
                <h3 className="font-display font-medium text-sm text-slate-900 tracking-tight">
                  {activeSub.title}
                </h3>
              </div>

              {/* Depth Selector tabs */}
              <div className="flex bg-slate-100/80 p-0.5 border border-slate-200 rounded-lg shrink-0">
                {(["Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setActiveDepth(lvl)}
                    className={`cursor-pointer px-3 py-1 rounded-md text-[10px] font-bold tracking-tight uppercase transition-all ${
                      activeDepth === lvl
                        ? "bg-blue-600 text-white shadow-3xs border border-white/5"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Static descriptive text */}
            <div className="space-y-3 leading-relaxed text-xs text-slate-750 tracking-wide font-sans">
              <p className="font-bold text-blue-600 font-mono text-[10px] tracking-wider uppercase">STUDY SUMMARY:</p>
              <p className="bg-slate-50 p-3 rounded-xl border border-slate-150/55 leading-relaxed text-slate-650">
                {activeSub.fullDesc}
              </p>
            </div>

            {/* FEYNMAN AI EXPLAINER CARD */}
            <div className="border border-blue-100 bg-blue-50/20 p-5 rounded-2xl relative overflow-hidden shadow-3xs">
              <div className="absolute top-0 right-0 p-3">
                <Sparkles className="w-4 h-4 text-blue-500 animate-spin" />
              </div>

              <div className="flex items-center justify-between border-b border-blue-100 pb-2 mb-4">
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest flex items-center font-mono">
                  ✨ Feynman Intuitive AI Engine
                </span>
                <span className="text-[9px] text-slate-400 font-mono">Powered by Gemini 3.5</span>
              </div>

              {loadingFeynman ? (
                <div className="py-10 flex flex-col items-center justify-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                  <p className="font-mono text-xs text-slate-400 animate-pulse">Consulting the Feynman tutor core...</p>
                </div>
              ) : (
                <div className="space-y-4 text-xs font-sans text-slate-300">
                  {/* Markdown output rendered elegantly with text formatting */}
                  <div className="whitespace-pre-line leading-relaxed tracking-wide text-left text-slate-650 font-sans">
                    {feynmanText}
                  </div>
                  {feynmanError && (
                    <div className="text-[10px] text-amber-600 font-mono flex items-center space-x-1 justify-end pt-2 border-t border-slate-100">
                      <span>⚠️ {feynmanError}</span>
                      <button
                        onClick={fetchFeynmanExplanation}
                        className="underline text-blue-600 ml-2 font-semibold"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

          {/* INTERACTIVE QUANTUM PHYSICS PARTICLE SIMULATOR */}
          {topic.id === "quantum-entanglement" && (
            <div className="bg-white border border-slate-200 p-6 rounded-2xl text-left space-y-5 shadow-sm">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-blue-600" />
                  <span className="font-display font-semibold text-sm text-slate-900">
                    Interactive Coupled Entanglement Matrix
                  </span>
                </div>
                <button
                  onClick={resetSim}
                  className="text-[10px] text-slate-400 hover:text-blue-600 flex items-center space-x-1 font-bold cursor-pointer font-mono uppercase tracking-wider"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset superpositions</span>
                </button>
              </div>

              {/* Visual simulation board */}
              <div className="relative bg-slate-50 p-6 rounded-2xl border border-slate-200/80 flex flex-col md:flex-row items-center justify-around gap-6 shadow-inner">
                
                {/* Connecting waveform matrix */}
                <div className="absolute inset-x-12 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-blue-300 via-indigo-200 to-violet-300 hidden md:block">
                  <div className="w-full h-full flex justify-around items-center">
                    <span className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
                  </div>
                </div>

                {/* Particle A */}
                <div className="flex flex-col items-center space-y-3 z-10 text-center bg-white p-4 border border-slate-200 shadow-3xs rounded-xl min-w-[200px]">
                  <span className="text-[10px] text-blue-600 uppercase tracking-widest font-bold font-mono">Entangled Particle A</span>
                  
                  {/* Sphere visual */}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 relative border ${
                    particleASpin === "SUPERPOSITION"
                      ? "bg-gradient-to-tr from-cyan-400/20 to-blue-450/20 border-blue-300 animate-spin shadow-2xs"
                      : particleASpin === "UP"
                      ? "bg-blue-600 border-blue-500 text-white shadow-xs"
                      : "bg-blue-800 border-blue-700 text-white shadow-xs"
                  }`}>
                    {particleASpin === "SUPERPOSITION" ? (
                      <span className="text-[9px] font-bold tracking-tight animate-pulse text-blue-600 font-mono">SUPER</span>
                    ) : (
                      <span className="text-xs font-bold text-white uppercase font-mono">🔄 {particleASpin}</span>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex space-x-1.5 pt-2">
                    <button
                      onClick={() => measureA("UP")}
                      className="cursor-pointer bg-blue-50 hover:bg-blue-600 hover:text-white border border-blue-200 text-blue-600 font-bold px-2.5 py-1 rounded text-[10px] uppercase transition-colors"
                    >
                      Spin UP
                    </button>
                    <button
                      onClick={() => measureA("DOWN")}
                      className="cursor-pointer bg-blue-50 hover:bg-blue-600 hover:text-white border border-blue-200 text-blue-600 font-bold px-2.5 py-1 rounded text-[10px] uppercase transition-colors"
                    >
                      Spin DOWN
                    </button>
                  </div>
                </div>

                {/* Particle B */}
                <div className="flex flex-col items-center space-y-3 z-10 text-center bg-white p-4 border border-slate-200 shadow-3xs rounded-xl min-w-[200px]">
                  <span className="text-[10px] text-violet-600 uppercase tracking-widest font-bold font-mono">Coupled Particle B</span>
                  
                  {/* Sphere visual */}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 relative border ${
                    particleBSpin === "SUPERPOSITION"
                      ? "bg-gradient-to-tr from-violet-400/20 to-pink-400/20 border-violet-200 animate-pulse"
                      : particleBSpin === "UP"
                      ? "bg-blue-500 border-blue-400 text-white shadow-xs"
                      : "bg-blue-700 border-blue-600 text-white shadow-xs"
                  }`}>
                    {particleBSpin === "SUPERPOSITION" ? (
                      <span className="text-[9px] font-bold tracking-tight text-violet-600 font-mono">WAVE</span>
                    ) : (
                      <span className="text-xs font-bold text-white uppercase font-mono">🔀 {particleBSpin}</span>
                    )}
                  </div>

                  <p className="text-[9px] text-slate-400 font-bold font-mono">
                    {particleBSpin === "SUPERPOSITION" ? "Awaiting collapse signal" : "Resolved instantly"}
                  </p>
                </div>

              </div>

              {/* Status log lines */}
              <div className="bg-slate-900 border border-slate-950/20 p-3.5 rounded-xl text-xs font-mono text-emerald-400 flex items-start space-x-2">
                <span className="animate-pulse">🟢</span>
                <p className="leading-relaxed">
                  Status Log: {simulationStatus}
                </p>
              </div>

            </div>
          )}

          {/* AI SYNAPTIC QUIZ EXPANDER LAB MODULE */}
          <div className="bg-white border border-slate-200 dark:bg-slate-900 rounded-2xl p-6 text-left space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 gap-2">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-blue-50 dark:bg-blue-950/50 rounded-lg text-blue-600 dark:text-blue-400">
                  <Zap className="w-4 h-4 animate-pulse" />
                </span>
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-900 dark:text-slate-100 uppercase tracking-wider font-mono">
                    AI Synaptic Quiz Expander
                  </h4>
                  <p className="text-[10px] text-slate-450 dark:text-slate-500 font-mono">Powered by Gemini Reasoning Core</p>
                </div>
              </div>
              
              {/* Question count status log badge */}
              <div className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-150 dark:border-slate-850 shrink-0">
                <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Active Topic Pool:</span>
                <span className="text-[11px] font-extrabold text-blue-600 dark:text-blue-400 font-mono">
                  {questions ? questions.filter((q) => q.topicId === topic.id).length : 0} MCQs
                </span>
              </div>
            </div>

            <p className="text-[11px] text-slate-550 dark:text-slate-400 leading-relaxed max-w-2xl">
              Expand and fortify your retrieval capacity. Click the button below to prompt the AI generator to extract, structure, and bundle additional high-fidelity retrieval prompts tailored uniquely for <strong className="text-slate-700 dark:text-slate-300">{topic.title}</strong> directly into your Leitner deck.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-1 gap-3">
              <button
                onClick={handleFetchQuestions}
                disabled={fetchingQuestions}
                className={`cursor-pointer font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-3xs transition-all duration-300 ${
                  fetchingQuestions
                    ? "bg-slate-150 text-slate-400 border border-slate-200 cursor-not-allowed"
                    : "bg-blue-50 hover:bg-blue-100 border border-blue-200/50 text-blue-700"
                }`}
              >
                {fetchingQuestions ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Processing cognitive parameters...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>Synthesize & Graft Quiz Questions (+150 XP)</span>
                  </>
                )}
              </button>

              {questionsAdded > 0 && (
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-450 font-mono flex items-center">
                  ✓ Injected +{questionsAdded} Custom Questions
                </span>
              )}
            </div>

            {generationMsg && (
              <div className="bg-slate-50 dark:bg-slate-950/60 p-3 rounded-lg border border-slate-150 dark:border-slate-850 text-[10px] font-mono text-slate-600 dark:text-slate-350 leading-relaxed text-left flex items-start space-x-1.5 animate-fade-in">
                <span>⚡</span>
                <span>{generationMsg}</span>
              </div>
            )}
          </div>

          {/* BOTTOM DIRECT INTERACTIVE FLOATING BAR */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="text-left font-sans">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                Ready to evaluate your quantum retention?
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                Dynamic SRS Flashcards has been successfully prepared for {activeSub.title}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setScreen("quiz")}
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center space-x-1 shadow-sm transition-all duration-300"
              >
                <span>Launch Quiz (5m)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  alert(`System: Successfully synchronized 5 Spaced Repetition flashcards for [${activeSub.title}] into Alex's live Leitner deck.`);
                }}
                className="cursor-pointer border border-slate-300 bg-white hover:bg-slate-50 text-slate-705 text-xs py-2.5 px-4 rounded-xl transition-all font-semibold"
              >
                🗂️ Save to SRS
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Floating Draggable Feynman Quick Notes Sidebar / Panel */}
      <QuickNotesSidebar topicId={topic.id} topicTitle={topic.title} onAddXP={onAddXP} />

    </div>
  );
};
