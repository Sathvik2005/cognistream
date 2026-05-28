import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
  Send,
  MessageSquare,
  HelpCircle,
  RefreshCw,
  Award,
  Settings
} from "lucide-react";
import { ScreenType, VoiceMessage, TutorPersonality } from "../types";

interface LiveVoiceSessionProps {
  setScreen: (screen: ScreenType) => void;
  xp: number;
  onAddXP: (points: number) => void;
}

export const LiveVoiceSession: React.FC<LiveVoiceSessionProps> = ({ setScreen, xp, onAddXP }) => {
  const [topic, setTopic] = useState<string>("Quantum Entanglement");
  const [personality, setPersonality] = useState<TutorPersonality>("Socratic");

  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: "m-1",
      sender: "tutor",
      text: "Greetings, Alex. Let's reflect on Quantum Entanglement today. When measuring Particle A, we immediately resolve Particle B's spin state regardless of distance. What suggests to you that Einstein was troubled by this instant correlation?",
      timestamp: "10:30 AM"
    }
  ]);

  const [inputText, setInputText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  
  // Waveform animations state
  const [isPlaying, setIsPlaying] = useState<boolean>(true); // Audio simulation active
  const [isMicOn, setIsMicOn] = useState<boolean>(false); // Speech Recognition mic
  const [volume, setVolume] = useState<number>(80);

  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll chats naturally
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle Fetching Socratic dialogue answers from Express Server API
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || loading) return;

    const userMsg: VoiceMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);
    setIsPlaying(false); // Silence before reply

    try {
      const response = await fetch("/api/gemini/socratic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ sender: m.sender, text: m.text })),
          topic,
          personality
        })
      });

      const data = await response.json();
      
      const tutorMsg: VoiceMessage = {
        id: `t-${Date.now()}`,
        sender: "tutor",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, tutorMsg]);
      onAddXP(50); // XP bonus for active discussion!
      
      // Auto speech synthesis of tutor replies if the global browser volume is turned on!
      if (volume > 0) {
        setIsPlaying(true);
        triggerTTSRead(data.text);
      }

    } catch (err) {
      console.error("Socratic Endpoint failed:", err);
      // Simulate fallback
      const errorMsg: VoiceMessage = {
        id: `e-${Date.now()}`,
        sender: "tutor",
        text: "[Socratic Signal Error] Let's reflect deeper. If measurement resolves states, does the particle possess a physical coordinate prior to collapse?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const triggerTTSRead = (text: string) => {
    try {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\[Simulation\s[^\]]*\]/g, ""); // clean tag
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      setIsPlaying(false);
    }
  };

  const toggleMicListeningValue = () => {
    setIsMicOn(!isMicOn);
    // Bind mock trigger text
    if (!isMicOn) {
      setInputText("What is the consequence of Bell's Theorem on local hidden variables?");
      triggerNotification("Speaking simulator triggered: speak concept now.");
    }
  };

  const triggerNotification = (msg: string) => {
    const banner = document.createElement("div");
    banner.className = "fixed bottom-24 left-6 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-blue-700 text-[10px] uppercase font-mono tracking-widest leading-none z-[9999] shadow-md animate-bounce";
    banner.innerText = `💡 ${msg}`;
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 2500);
  };

  // Waveform bars
  const waveBarsCount = 18;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 text-slate-800 font-sans text-left">
      
      {/* Target heading and configuration panels */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-205 pb-5 gap-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-150 px-2.5 py-1 rounded">
            Socratic Voice Studio
          </span>
          <h2 className="font-display font-bold text-2xl text-slate-900 mt-1.5 flex items-center">
            Guided Socratic Session
          </h2>
        </div>

        {/* Configuration strip */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Personality selector */}
          <div className="flex bg-slate-100 p-1 border border-slate-200 rounded-xl">
            {(["Socratic", "Encouraging", "Direct"] as const).map((persona) => (
              <button
                key={persona}
                onClick={() => setPersonality(persona)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-tight uppercase transition-all ${
                  personality === persona
                    ? "bg-blue-600 text-white font-semibold shadow-3xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title={`Change AI Socratic voice tutor behavior to ${persona}`}
              >
                {persona}
              </button>
            ))}
          </div>

          <span className="w-[1px] h-6 bg-slate-200 hidden sm:block" />

          {/* Topic selector slider */}
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="bg-white border border-slate-200 py-1.5 px-3 rounded-xl text-[10.5px] uppercase font-bold tracking-tight text-blue-700 cursor-pointer shadow-3xs"
          >
            <option value="Quantum Entanglement">Quantum Entanglement</option>
            <option value="Neuroplasticity & Focus">Neuroplasticity & Focus</option>
            <option value="Neural Networks">Neural Networks</option>
            <option value="Advanced Statistics">Advanced Statistics</option>
          </select>
        </div>
      </div>

      {/* Main Double Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Waveform and Voice controls (Col span 5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between items-center text-center space-y-6 relative overflow-hidden min-h-[380px] shadow-sm animate-fade-in">
          
          <div className="w-full text-xs text-slate-500 uppercase tracking-widest font-mono pb-2 border-b border-slate-100 flex items-center justify-between">
            <span>Audio Waveform Grid</span>
            <span className={isPlaying ? "text-emerald-600 font-semibold" : "text-slate-400"}>
              ● {isPlaying ? "Transmitting" : "Muted"}
            </span>
          </div>

          {/* Graphical pulsing waveforms */}
          <div className="flex items-center justify-center gap-1.5 w-full h-36 border border-slate-100 bg-slate-50/50 rounded-2xl relative p-4 overflow-hidden">
            
            {/* Pulsing neon rings */}
            {isPlaying && (
              <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-2xl animate-ping opacity-30 pointer-events-none" />
            )}

            {Array.from({ length: waveBarsCount }).map((_, idx) => {
              // Custom rhythmic pulsing heights calculations
              const delay = idx * 80;
              const heightClass = isPlaying
                ? "h-20 animate-[pulse_1s_infinite]"
                : "h-2.5 bg-slate-200";

              return (
                <div
                  key={idx}
                  className={`w-1.5 bg-gradient-to-t from-blue-600 via-blue-400 to-blue-500 rounded-full transition-all duration-300 ${heightClass}`}
                  style={{
                    animationDelay: `${delay}ms`,
                    // Dynamic scaling for randomized heights
                    transform: isPlaying ? `scaleY(${0.4 + Math.abs(Math.sin((idx + 1) * 0.5))})` : "none"
                  }}
                />
              );
            })}
          </div>

          {/* Floating volume / voice selectors controls */}
          <div className="w-full space-y-4">
            
            <div className="flex items-center justify-around bg-slate-50 border border-slate-205 p-3 rounded-full max-w-xs mx-auto shadow-3xs">
              
              {/* Mic Controls */}
              <button
                onClick={toggleMicListeningValue}
                className={`cursor-pointer rounded-full p-2.5 transition-all duration-300 ${
                  isMicOn
                    ? "bg-rose-500 text-white animate-pulse"
                    : "bg-white border border-slate-200 text-slate-450 hover:text-slate-800 shadow-3xs"
                }`}
                title={isMicOn ? "Turn off mic" : "Turn on speech microphone listening"}
              >
                {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>

              <span className="w-[1px] h-5 bg-slate-200" />

              {/* Speaker TTS Control */}
              <button
                onClick={() => {
                  const nextVol = volume === 0 ? 80 : 0;
                  setVolume(nextVol);
                  if (nextVol === 0) {
                    window.speechSynthesis.cancel();
                    setIsPlaying(false);
                  } else if (messages.length > 0) {
                    setIsPlaying(true);
                    triggerTTSRead(messages[messages.length - 1].text);
                  }
                }}
                className={`cursor-pointer rounded-full p-2.5 transition-all ${
                  volume > 0 ? "bg-blue-50 text-blue-600 border border-blue-150" : "bg-white border border-slate-200 text-slate-405 hover:text-slate-700"
                }`}
                title="Toggle vocal reading out loud"
              >
                {volume > 0 ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <span className="w-[1px] h-5 bg-slate-200" />

              {/* Pause / Resume Waveform Display */}
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  if (isPlaying) {
                    window.speechSynthesis.cancel();
                  }
                }}
                className={`cursor-pointer rounded-full p-2.5 transition-all text-slate-400 hover:text-slate-705`}
                title="Toggle animated simulation"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

            </div>

            {/* In-tutor insight logging block */}
            <button
              onClick={() => {
                triggerNotification("Saved! Lesson insight successfully added to Leitner decks.");
              }}
              className="cursor-pointer text-[10px] text-blue-600 hover:text-blue-700 border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 rounded-xl transition-all w-full leading-none font-bold block text-center shadow-3xs"
            >
              📥 Save Recent Reflection to SRS
            </button>
          </div>

        </div>

        {/* Right Side: Chat / Transcript thread (Col span 7) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between h-[450px] shadow-sm">
          
          {/* Scrollable Conversation transcripts */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 select-text">
            {messages.map((m) => {
              const isTutor = m.sender === "tutor";
              return (
                <div
                  key={m.id}
                  className={`flex ${isTutor ? "justify-start" : "justify-end"} text-left animate-in fade-in-60`}
                >
                  <div className={`p-4 rounded-xl text-xs leading-relaxed max-w-[85%] border shadow-3xs ${
                    isTutor
                      ? "bg-slate-50/80 border-slate-200 text-slate-800"
                      : "bg-blue-50 border-blue-150 text-blue-900"
                  }`}>
                    {/* Speaker Header label strip */}
                    <div className={`flex items-center justify-between border-b pb-1.5 mb-2 text-[9px] font-bold uppercase ${
                      isTutor ? "border-slate-200 text-slate-455" : "border-blue-105 text-blue-600"
                    }`}>
                      <span>{isTutor ? `🛡️ ${personality} AI Tutor` : "👤 Alex"}</span>
                      <span>{m.timestamp}</span>
                    </div>
                    <p className="font-sans leading-relaxed tracking-wide whitespace-pre-line">
                      {m.text}
                    </p>
                  </div>
                </div>
              );
            })}
            
            {loading && (
              <div className="flex justify-start text-left animate-pulse">
                <div className="bg-slate-50 p-3.5 rounded-xl text-xs text-slate-500 border border-slate-200 font-sans w-48 flex items-center justify-center space-x-2 shadow-3xs animate-fade-in">
                  <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" />
                  <span>Tutor is formulating...</span>
                </div>
              </div>
            )}
            
            <div ref={listEndRef} />
          </div>

          {/* Typing entry box */}
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a Socratic follow-up concept..."
              className="flex-1 bg-white border border-slate-200 rounded-xl text-xs px-4 py-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 font-sans shadow-3xs"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-3 flex items-center justify-center transition-colors disabled:opacity-40 shadow-3xs"
              title="Submit Socratic response"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
};
