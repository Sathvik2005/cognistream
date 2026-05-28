import React, { useState, useEffect } from "react";
import {
  Flame,
  HelpCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Clock,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Award
} from "lucide-react";
import { ScreenType, QuizQuestion } from "../types";
import { INITIAL_QUESTIONS } from "../data";

interface QuizScreenProps {
  setScreen: (screen: ScreenType) => void;
  onAddXP: (points: number) => void;
  onIncrementStreak: () => void;
  onRegisterVoiceTrigger?: (onTrigger: (index: number) => void) => void;
  questions?: QuizQuestion[];
  setQuestions?: React.Dispatch<React.SetStateAction<QuizQuestion[]>>;
  activeTopicId?: string;
  onTopicMastered?: (topicId: string, pointsGained: number) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  setScreen,
  onAddXP,
  onIncrementStreak,
  onRegisterVoiceTrigger,
  questions: questionsProp,
  setQuestions,
  activeTopicId,
  onTopicMastered
}) => {
  // Derive filtered, topic-specific active questions list
  const activeQuestions = React.useMemo(() => {
    const rawList = questionsProp || INITIAL_QUESTIONS;
    if (activeTopicId) {
      const filtered = rawList.filter((q) => q.topicId === activeTopicId);
      return filtered.length > 0 ? filtered : rawList;
    }
    return rawList;
  }, [questionsProp, activeTopicId]);

  const [currIndex, setCurrIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // SRS Leitner Confidence Deck state
  const [confidenceSaved, setConfidenceSaved] = useState<boolean>(false);
  const [srsActionMsg, setSrsActionMsg] = useState<string>("");

  // Quiz Timer configuration
  const [timeLeft, setTimeLeft] = useState<number>(168); // 2 mins and 48 seconds as mock template
  const [correctAnswers, setCorrectAnswers] = useState<number>(0);
  const [quizDone, setQuizDone] = useState<boolean>(false);

  const activeQuestion = activeQuestions[currIndex];

  // Tick Timer
  useEffect(() => {
    if (timeLeft <= 0 || quizDone) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, quizDone]);

  // Hook STT verbal answers from VoiceController
  useEffect(() => {
    if (onRegisterVoiceTrigger) {
      onRegisterVoiceTrigger((idx: number) => {
        if (!isAnswered && idx >= 0 && idx < activeQuestion.options.length) {
          handleSelectOption(idx);
        }
      });
    }
  }, [currIndex, isAnswered]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === activeQuestion.correctIndex) {
      onAddXP(150); // High impact quiz xp rewards
      setCorrectAnswers((c) => c + 1);
    }
  };

  const applySrsSchedule = (level: "Again" | "Hard" | "Good" | "Easy", days: string) => {
    setConfidenceSaved(true);
    setSrsActionMsg(`Rescheduled! Concept saved with Leitner interval: [${level} - due in ${days}].`);
  };

  const handleNext = () => {
    setConfidenceSaved(false);
    setSrsActionMsg("");
    setShowHint(false);
    setIsAnswered(false);
    setSelectedOption(null);

    if (currIndex + 1 < activeQuestions.length) {
      setCurrIndex((prev) => prev + 1);
    } else {
      setQuizDone(true);
      onIncrementStreak(); // Completed full daily quiz block!
      if (onTopicMastered && activeTopicId) {
        onTopicMastered(activeTopicId, correctAnswers * 150);
      }
    }
  };

  const restartQuiz = () => {
    setQuizDone(false);
    setCurrIndex(0);
    setCorrectAnswers(0);
    setTimeLeft(168);
    setConfidenceSaved(false);
    setSrsActionMsg("");
    setIsAnswered(false);
    setSelectedOption(null);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Quiz Screen Finished Stage */}
      {quizDone ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6 max-w-xl mx-auto shadow-sm">
          <div className="p-4 bg-amber-100 rounded-full w-fit mx-auto border border-amber-200">
            <Award className="w-12 h-12 text-amber-600 animate-bounce" />
          </div>
          
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-900 uppercase tracking-tight">
              Evaluation Completed!
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-mono">
              Alex, you successfully processed today's critical Leitner spacing deck.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 border border-slate-150 rounded-xl max-w-xs mx-auto">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Accuracy</span>
              <span className="text-lg font-bold text-emerald-600 font-mono">
                {Math.round((correctAnswers / activeQuestions.length) * 100)}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-mono">Points Gained</span>
              <span className="text-lg font-bold text-amber-600 font-mono">
                +{correctAnswers * 150} XP
              </span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed font-sans max-w-md mx-auto">
            Synaptic myelination index augmented up to **optimal**. Good sleep phase tonight locks in these structural pathways permanently.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setScreen("dashboard")}
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 w-full sm:w-auto text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-3xs"
            >
              Back to Dashboard
            </button>
            <button
              onClick={restartQuiz}
              className="cursor-pointer border border-slate-300 hover:border-slate-400 hover:bg-slate-50 w-full sm:w-auto text-slate-650 px-6 py-3 rounded-xl text-xs uppercase font-bold transition-all"
            >
              Retry Quiz Deck
            </button>
          </div>
        </div>
      ) : (
        /* Active Quiz gameplay */
        <div className="space-y-6">
          
          {/* Header Progress Indicators */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] uppercase font-mono text-blue-700 font-bold bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
                Active Leitner Reps Quiz
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-2">
                Neuroplasticity & Entanglement Review
              </h3>
            </div>

            {/* Timer countdown bubble */}
            <div className="flex items-center space-x-2 bg-rose-50 border border-rose-150 px-3 py-1.5 rounded-xl">
              <Clock className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
              <span className="text-xs font-bold text-rose-600 font-mono">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          {/* Progress bar state */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>Question {currIndex + 1} of {activeQuestions.length}</span>
              <span>{Math.round(((currIndex) / activeQuestions.length) * 100)}% complete</span>
            </div>
            <div className="w-full bg-slate-100 border border-slate-200 p-[2px] rounded-full">
              <div
                className="h-2 bg-blue-600 rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(37,99,235,0.3)]"
                style={{ width: `${((currIndex) / activeQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Active Question Display Card */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 shadow-sm">
            <h4 className="font-display font-bold text-base text-slate-900 leading-relaxed tracking-wide text-left">
              {activeQuestion.question}
            </h4>

            {/* Choice answering Buttons */}
            <div className="grid grid-cols-1 gap-3.5 pt-2">
              {activeQuestion.options.map((option, i) => {
                let btnStyle = "bg-slate-50 border-slate-200 hover:border-slate-450 hover:bg-slate-100/50 text-slate-700";
                
                if (isAnswered) {
                  if (i === activeQuestion.correctIndex) {
                    btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-700 font-semibold";
                  } else if (i === selectedOption) {
                    btnStyle = "bg-rose-50 border-rose-400 text-rose-700 font-semibold";
                  } else {
                    btnStyle = "bg-slate-50/50 border-slate-150 text-slate-400 cursor-not-allowed opacity-55";
                  }
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(i)}
                    disabled={isAnswered}
                    className={`cursor-pointer w-full text-left px-4 py-3.5 rounded-xl text-xs border flex items-center justify-between transition-all duration-300 ${btnStyle}`}
                  >
                    <span className="flex-1 pr-4">{option}</span>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-bold shrink-0 bg-white border border-slate-200 px-20 px-2 py-0.5 rounded text-slate-400 shadow-3xs">
                      Option {String.fromCharCode(65 + i)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hint & Socratic explanations overlay */}
            <div className="space-y-3">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowHint(!showHint)}
                  disabled={isAnswered}
                  className="cursor-pointer text-[10px] text-blue-600 hover:text-blue-700 underline font-bold flex items-center space-x-1"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>Reveal logic hint</span>
                </button>
              </div>

              {showHint && !isAnswered && (
                <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl text-[11px] leading-relaxed text-slate-500 text-left">
                  {activeQuestion.hint}
                </div>
              )}

              {/* Revealed Answer explanations */}
              {isAnswered && (
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-4 text-left font-sans">
                  <div className="flex items-center space-x-2 text-[11px] text-blue-600 font-mono font-bold tracking-widest uppercase border-b border-slate-150 pb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Socratic Realization</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed tracking-wide">
                    {activeQuestion.explanation}
                  </p>

                  {/* ACTIVE COGNITIVE LEITNER CONFIENCE DECK INPUTS */}
                  <div className="border border-blue-100 bg-blue-50/20 p-4 rounded-xl space-y-3 pt-3">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-blue-700 font-bold block">
                      📥 Leitner Spacing Confidence Selector
                    </span>
                    <p className="text-[10px] text-slate-550 font-sans leading-relaxed">
                      Alex, evaluate your biological ease of recall for this prompt to optimize future scheduled repetitions:
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      <button
                        onClick={() => applySrsSchedule("Again", "10 min")}
                        disabled={confidenceSaved}
                        className="cursor-pointer bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 font-mono font-bold py-2 rounded text-[10px] uppercase tracking-wide transition-colors shadow-3xs"
                      >
                        Again <span className="block text-[9px] font-normal font-sans opacity-80">(10m)</span>
                      </button>
                      <button
                        onClick={() => applySrsSchedule("Hard", "2 days")}
                        disabled={confidenceSaved}
                        className="cursor-pointer bg-white hover:bg-amber-50 border border-amber-250 text-amber-700 font-mono font-bold py-2 rounded text-[10px] uppercase tracking-wide transition-colors shadow-3xs"
                      >
                        Hard <span className="block text-[9px] font-normal font-sans opacity-80">(2d)</span>
                      </button>
                      <button
                        onClick={() => applySrsSchedule("Good", "4 days")}
                        disabled={confidenceSaved}
                        className="cursor-pointer bg-white hover:bg-blue-50 border border-blue-200 text-blue-600 font-mono font-bold py-2 rounded text-[10px] uppercase tracking-wide transition-colors shadow-3xs"
                      >
                        Good <span className="block text-[9px] font-normal font-sans opacity-80">(4d)</span>
                      </button>
                      <button
                        onClick={() => applySrsSchedule("Easy", "7 days")}
                        disabled={confidenceSaved}
                        className="cursor-pointer bg-white hover:bg-emerald-50 border border-emerald-250 text-emerald-700 font-mono font-bold py-2 rounded text-[10px] uppercase tracking-wide transition-colors shadow-3xs"
                      >
                        Easy <span className="block text-[9px] font-normal font-sans opacity-80">(7d)</span>
                      </button>
                    </div>

                    {srsActionMsg && (
                      <div className="text-[10px] text-emerald-600 font-mono text-center pt-2 leading-none border-t border-slate-100">
                        ✓ {srsActionMsg}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action footer controls */}
          <div className="flex items-center justify-between pt-4 font-sans">
            <button
              onClick={() => setScreen("dashboard")}
              className="cursor-pointer text-xs text-slate-500 hover:text-slate-800 py-2 border border-slate-200 hover:border-slate-350 px-4 rounded-xl shadow-3xs bg-white"
            >
              Abort Deck
            </button>
            
            {isAnswered && (
              <button
                onClick={handleNext}
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center space-x-1 shadow-sm"
              >
                <span>{currIndex + 1 < activeQuestions.length ? "Continue Reps" : "Compile Results"}</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
