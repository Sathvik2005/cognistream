import { useState } from "react";
import { ScreenType, QuizQuestion } from "./types";
import { INITIAL_QUESTIONS } from "./data";
import { Navigation } from "./components/Navigation";
import { VoiceController } from "./components/VoiceController";
import { CongratulatoryToast } from "./components/CongratulatoryToast";

// Screens Modules
import { LandingPage } from "./components/LandingPage";
import { Dashboard } from "./components/Dashboard";
import { TopicDeepDive } from "./components/TopicDeepDive";
import { QuizScreen } from "./components/QuizScreen";
import { StudyPlan } from "./components/StudyPlan";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";
import { KnowledgeGraph } from "./components/KnowledgeGraph";
import { Communities } from "./components/Communities";
import { LiveVoiceSession } from "./components/LiveVoiceSession";
import { AIIntellectLabs } from "./components/AIIntellectLabs";

export default function App() {
  const [screen, setScreen] = useState<ScreenType>("landing");
  
  // Custom theme control system for low-light support with system preferences fallback
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("cognistream-theme");
      if (savedTheme === "dark") return true;
      if (savedTheme === "light") return false;
      // No override saved, default to system preference (prefers-color-scheme)
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const toggleDarkMode = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    localStorage.setItem("cognistream-theme", nextMode ? "dark" : "light");
  };
  
  // Gamified User Statistics
  const [streak, setStreak] = useState<number>(12);
  const [xp, setXp] = useState<number>(2450);

  // Shared global states for topic selection and dynamic questions
  const [activeTopicId, setActiveTopicId] = useState<string>("quantum-entanglement");
  const [activeNodeId, setActiveNodeId] = useState<string>("entanglement");
  const [activeGroupId, setActiveGroupId] = useState<string>("g-quantum");
  const [questions, setQuestions] = useState<QuizQuestion[]>(INITIAL_QUESTIONS);

  // Congratulatory Toast state
  const [isToastOpen, setIsToastOpen] = useState<boolean>(false);
  const [toastTopicTitle, setToastTopicTitle] = useState<string>("");
  const [toastXpEarned, setToastXpEarned] = useState<number>(0);
  const [toastNextNodeLabel, setToastNextNodeLabel] = useState<string>("");

  const handleTopicMastered = (topicId: string, pointsGained: number) => {
    let title = topicId === "quantum-entanglement" ? "Quantum Entanglement" : "Neuroplasticity & Focus";
    setToastTopicTitle(title);
    setToastXpEarned(pointsGained);
    setToastNextNodeLabel(topicId === "quantum-entanglement" ? "Superposition & Quantum Crypto" : "Acetylcholine Gating & Focus Blocks");
    setIsToastOpen(true);
  };

  // Active Contextual explanation text read out loud by TTS speech
  const [speechExplanation, setSpeechExplanation] = useState<string>("");

  // Handler callback for Speech-to-Text quiz selection bridging
  const [onVoiceQuizOptionHandler, setOnVoiceQuizOptionHandler] = useState<((index: number) => void) | undefined>(undefined);

  const handleAddXP = (points: number) => {
    setXp((prev) => prev + points);
  };

  const handleIncrementStreak = () => {
    setStreak((prev) => prev + 1);
  };

  const handleSearchResultSelect = (category: "topic" | "node" | "clan", id: string) => {
    if (category === "topic") {
      setActiveTopicId(id);
      setScreen("topic-deep-dive");
    } else if (category === "node") {
      setActiveNodeId(id);
      setScreen("knowledge-graph");
    } else if (category === "clan") {
      setActiveGroupId(id);
      setScreen("communities");
    }
  };

  return (
    <div className={`min-h-screen font-sans flex flex-col justify-between select-none relative selection:bg-blue-500/35 selection:text-slate-900 transition-all duration-300 ${isDarkMode ? "dark-mode-active bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
      {/* 1. Global Header Navigation (only displayed on inside screens) */}
      {screen !== "landing" && (
        <Navigation
          currentScreen={screen}
          setScreen={setScreen}
          streak={streak}
          xp={xp}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onSearchResultSelect={handleSearchResultSelect}
        />
      )}

      {/* 2. Inner Screen Container */}
      <main className="flex-1 w-full relative z-10 transition-all duration-300">
        {screen === "landing" && (
          <LandingPage
            setScreen={setScreen}
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
        {screen === "dashboard" && (
          <Dashboard
            setScreen={setScreen}
            streak={streak}
            xp={xp}
          />
        )}
        {screen === "topic-deep-dive" && (
          <TopicDeepDive
            setScreen={setScreen}
            onSetExplanationTextForSpeech={setSpeechExplanation}
            activeTopicId={activeTopicId}
            setActiveTopicId={setActiveTopicId}
            questions={questions}
            setQuestions={setQuestions}
            onAddXP={handleAddXP}
          />
        )}
        {screen === "quiz" && (
          <QuizScreen
            setScreen={setScreen}
            onAddXP={handleAddXP}
            onIncrementStreak={handleIncrementStreak}
            onRegisterVoiceTrigger={(cb) => setOnVoiceQuizOptionHandler(() => cb)}
            questions={questions}
            setQuestions={setQuestions}
            activeTopicId={activeTopicId}
            onTopicMastered={handleTopicMastered}
          />
        )}
        {screen === "study-plan" && <StudyPlan setScreen={setScreen} />}
        {screen === "analytics" && <AnalyticsDashboard setScreen={setScreen} />}
        {screen === "knowledge-graph" && (
          <KnowledgeGraph
            setScreen={setScreen}
            activeNodeId={activeNodeId}
            setActiveNodeId={setActiveNodeId}
          />
        )}
        {screen === "communities" && (
          <Communities
            setScreen={setScreen}
            xp={xp}
            streak={streak}
            selectedGroupId={activeGroupId}
            setSelectedGroupId={setActiveGroupId}
          />
        )}
        {screen === "live-voice" && (
          <LiveVoiceSession
            setScreen={setScreen}
            xp={xp}
            onAddXP={handleAddXP}
          />
        )}
        {screen === "ai-labs" && (
          <AIIntellectLabs
            onAddXP={handleAddXP}
            setScreen={setScreen}
          />
        )}
      </main>

      {/* 3. Global Floating Speech/Audio Controller Orbs */}
      <VoiceController
        currentScreen={screen}
        setScreen={setScreen}
        activeExplanationText={speechExplanation}
        onVoiceQuizOption={onVoiceQuizOptionHandler}
      />

      {/* 4. Congratulatory Mastery Toast (displays hovering elegantly when triggered) */}
      <CongratulatoryToast
        isOpen={isToastOpen}
        topicTitle={toastTopicTitle}
        xpEarned={toastXpEarned}
        nextNodeLabel={toastNextNodeLabel}
        onClose={() => setIsToastOpen(false)}
        onNavigateToGraph={() => {
          setIsToastOpen(false);
          setScreen("knowledge-graph");
        }}
      />
    </div>
  );
}
