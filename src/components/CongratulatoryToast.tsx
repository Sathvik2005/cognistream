import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, Sparkles, ArrowRight, X, Compass } from "lucide-react";
import confetti from "canvas-confetti";

interface CongratulatoryToastProps {
  isOpen: boolean;
  topicTitle: string;
  xpEarned: number;
  nextNodeLabel: string;
  onClose: () => void;
  onNavigateToGraph: () => void;
}

export const CongratulatoryToast: React.FC<CongratulatoryToastProps> = ({
  isOpen,
  topicTitle,
  xpEarned,
  nextNodeLabel,
  onClose,
  onNavigateToGraph
}) => {
  useEffect(() => {
    if (isOpen) {
      // Initial centered explosion
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 10000
      });

      // Left-side corner blast
      const timer1 = setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.85 },
          zIndex: 10000
        });
      }, 250);

      // Right-side corner blast
      const timer2 = setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.85 },
          zIndex: 10000
        });
      }, 450);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[420px] z-[9999] bg-white dark:bg-slate-900 border-2 border-amber-400 rounded-2xl shadow-2xl overflow-hidden p-5 space-y-4 animate-in fade-in"
        >
          {/* Sparkles / Glowing background decoration */}
          <div className="absolute top-0 right-0 p-3 pt-4 pr-4 pointer-events-none opacity-40">
            <Sparkles className="w-8 h-8 text-amber-500 animate-[spin_4s_linear_infinite]" />
          </div>

          <div className="flex items-start gap-3.5">
            {/* Crown / Award Badge Icon */}
            <div className="p-3 bg-amber-50 border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800 rounded-2xl shrink-0 flex items-center justify-center shadow-3xs">
              <Award className="w-7 h-7 text-amber-600 dark:text-amber-400 animate-bounce" />
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-900 font-mono tracking-wider">
                  🏆 TOPIC MASTERED
                </span>
                <button
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <h4 className="font-display font-medium text-slate-900 dark:text-slate-50 text-sm tracking-tight leading-snug">
                {topicTitle}
              </h4>
            </div>
          </div>

          <div className="space-y-3.5 text-xs">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Sensational job! You passed your Leitner spacing diagnostic with stellar accuracy, fully stabilizing your dendritic pathways.
            </p>

            {/* Stats Earned Box */}
            <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-150 dark:border-slate-850">
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-450 dark:text-slate-500 font-mono">
                  Points Allocated
                </span>
                <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400 font-mono">
                  +{xpEarned} XP
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-wider font-bold text-slate-450 dark:text-slate-500 font-mono">
                  Biological Gain
                </span>
                <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-450 font-mono">
                  +12.8% Recall
                </span>
              </div>
            </div>

            {/* Next Recommended Node and CTA */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                <span>Next Node: <strong className="text-slate-700 dark:text-slate-300 font-bold">{nextNodeLabel}</strong></span>
              </div>
              <button
                onClick={onNavigateToGraph}
                className="w-full bg-blue-600 hover:bg-blue-700 active:scale-98 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center space-x-1 shadow-sm transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4 mr-1 animate-pulse" />
                <span>Navigate & Explore Topology</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
