import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Volume2, VolumeX, HelpCircle, X, ChevronRight, MessageSquareCode, Globe, Sliders } from "lucide-react";
import { ScreenType } from "../types";

interface VoiceControllerProps {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  onVoiceQuizOption?: (index: number) => void;
  activeTopicName?: string;
  activeExplanationText?: string;
}

// Multilingual keywords mapping for high precision Indian and international voice controls
const languageKeywords: Record<string, Record<string, string[]>> = {
  "te-IN": {
    "dashboard": ["డాష్బోర్డ్", "డ్యాష్‌బోర్డ్", "dashboard", "డ్యాష్", "బోర్డ్"],
    "landing": ["హోమ్", "ల్యాండింగ్", "మొదటి పేజీ", "landing", "home"],
    "graph": ["గ్రాఫ్", "కాన్సెప్ట్", "నకషా", "graph"],
    "quiz": ["క్విజ్", "పరీక్ష", "పరిక్ష", "quiz"],
    "help": ["సహాయం", "సహాయం చేయి", "help"]
  },
  "hi-IN": {
    "dashboard": ["डैशबोर्ड", "डैश बोर्ड", "dashboard"],
    "landing": ["होम", "मुख्य", "लँडिंग", "landing", "home"],
    "graph": ["ग्राफ़", "नक्शा", "ज्ञान ग्राफ़", "graph"],
    "quiz": ["क्विज़", "क्विज", "परीक्षा", "quiz"],
    "help": ["मदद", "सहायता", "help"]
  },
  "ta-IN": {
    "dashboard": ["டாஷ்போர்டு", "டாஷ்போர்ட்", "dashboard"],
    "landing": ["முகப்பு", "ஹோம்", "ஹோம் பேஜ்", "landing", "home"],
    "graph": ["வரைபடம்", "கிராப்", "graph"],
    "quiz": ["விதிமுறை", "தேர்வு", "பரிட்சை", "quiz"],
    "help": ["உதவி", "ஹெல்ப்", "help"]
  },
  "kn-IN": {
    "dashboard": ["ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", "ಡ್ಯಾಶ್", "dashboard"],
    "landing": ["ಮುಖಪುಟ", "ಹೋಮ್", "landing", "home"],
    "graph": ["ನಕ್ಷೆ", "ಗ್ರಾಫ್", "ಛಾಯಾಚಿತ್ರ", "graph"],
    "quiz": ["ಪರೀಕ್ಷೆ", "ಕ್ವಿಜ್", "quiz"],
    "help": ["ಸಹಾಯ", "help"]
  }
};

export const VoiceController: React.FC<VoiceControllerProps> = ({
  currentScreen,
  setScreen,
  onVoiceQuizOption,
  activeTopicName = "Quantum Entanglement",
  activeExplanationText = ""
}) => {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false); // TTS mute
  const [lastTranscript, setLastTranscript] = useState<string>("");
  const [showCommands, setShowCommands] = useState<boolean>(false);
  const [alertMsg, setAlertMsg] = useState<string>("");
  const [supported, setSupported] = useState<boolean>(true);

  // Dynamic voice settings states
  const [showVoiceConfig, setShowVoiceConfig] = useState<boolean>(false);
  const [inputLang, setInputLang] = useState<string>("en-US");
  const [systemVoices, setSystemVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");
  const [voiceRate, setVoiceRate] = useState<number>(1.05);
  const [voicePitch, setVoicePitch] = useState<number>(1.0);

  const recognitionRef = useRef<any>(null);

  // Fetch installed browser synthesis engines
  useEffect(() => {
    const updateVoices = () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        const voicesList = window.speechSynthesis.getVoices();
        setSystemVoices(voicesList);
        
        // Auto-select Indian voice if available representing language inputs
        if (!selectedVoiceURI) {
          const indianVoice = voicesList.find(
            (v) => v.lang.includes("IN") || v.name.toLowerCase().includes("india")
          );
          if (indianVoice) {
            setSelectedVoiceURI(indianVoice.voiceURI);
          }
        }
      }
    };

    updateVoices();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  useEffect(() => {
    // Check Speech Recognition support
    const SpeechRecognitionObj =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionObj) {
      setSupported(false);
      return;
    }

    try {
      const rec = new SpeechRecognitionObj();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = inputLang;

      rec.onstart = () => {
        setIsListening(true);
        triggerToast("Listening actively... Say a command!");
      };

      rec.onresult = (event: any) => {
        const resultIndex = event.resultIndex;
        const transcript = event.results[resultIndex][0].transcript.toLowerCase().trim();
        setLastTranscript(transcript);
        processCommand(transcript);
      };

      rec.onerror = (e: any) => {
        console.error("Speech Recognition Error:", e);
        if (e.error === "not-allowed") {
          triggerToast("Microphone access denied. Enable mic in address bar.");
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    } catch (err) {
      console.error("Failed to initialize Speech Recognition:", err);
      setSupported(false);
    }

    // Welcoming voice on launch (only once)
    const welcomeTimeout = setTimeout(() => {
      speakText("Welcome to CogniStream. Click the microphone corner icon for hands-free study activation.");
    }, 1200);

    return () => {
      clearTimeout(welcomeTimeout);
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  // Sync Input recognition language changes without tearing down recording session
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = inputLang;
    }
  }, [inputLang]);

  const triggerToast = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => {
      setAlertMsg((curr) => (curr === msg ? "" : curr));
    }, 4000);
  };

  const speakText = (text: string) => {
    if (isMuted) return;
    try {
      window.speechSynthesis.cancel();
      // Clean HTML tags if any
      const cleanText = text.replace(/<[^>]*>/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = voiceRate;
      utterance.pitch = voicePitch;

      // Select matching voice
      if (selectedVoiceURI && systemVoices.length > 0) {
        const matchVoice = systemVoices.find((v) => v.voiceURI === selectedVoiceURI);
        if (matchVoice) {
          utterance.voice = matchVoice;
        }
      }

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.error("Speech Synthesis failed:", err);
    }
  };

  const stopActiveSpeech = () => {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  };

  const toggleListening = () => {
    if (!supported) {
      triggerToast("Speech recognition not supported in this frame.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
      } catch (err) {
        recognitionRef.current.abort();
        setTimeout(() => recognitionRef.current.start(), 200);
      }
    }
  };

  const processCommand = (command: string) => {
    console.log("Processing Voice Command:", command);
    triggerToast(`Heard: "${command}"`);

    const matchedCMD = command.toLowerCase().trim();

    // Check multilingual translated keywords for Indian languages
    const langMap = languageKeywords[inputLang];
    if (langMap) {
      for (const [englishCommand, foreignPhrases] of Object.entries(langMap)) {
        if (foreignPhrases.some((phrase) => matchedCMD.includes(phrase))) {
          if (englishCommand === "dashboard") {
            setScreen("dashboard");
            speakText("Opening your learner dashboard.");
            return;
          }
          if (englishCommand === "landing") {
            setScreen("landing");
            speakText("Navigating to home landing page.");
            return;
          }
          if (englishCommand === "graph") {
            setScreen("knowledge-graph");
            speakText("Launching visual knowledge graph explorer.");
            return;
          }
          if (englishCommand === "quiz") {
            setScreen("quiz");
            speakText("Initiating adaptive cognitive quiz.");
            return;
          }
          if (englishCommand === "help") {
            setShowCommands(true);
            speakText("I will render details of help commands.");
            return;
          }
        }
      }
    }

    // Standard Navigation
    if (matchedCMD.includes("go home") || matchedCMD.includes("go to landing") || matchedCMD.includes("landing")) {
      setScreen("landing");
      speakText("Navigating to home landing page.");
      return;
    }
    if (matchedCMD.includes("go dashboard") || matchedCMD.includes("go to dashboard") || matchedCMD === "dashboard") {
      setScreen("dashboard");
      speakText("Opening your learner dashboard.");
      return;
    }
    if (matchedCMD.includes("go graph") || matchedCMD.includes("go knowledge graph") || matchedCMD.includes("knowledge graph")) {
      setScreen("knowledge-graph");
      speakText("Launching visual knowledge graph explorer.");
      return;
    }
    if (matchedCMD.includes("go to topic") || matchedCMD.includes("go topic") || matchedCMD.includes("quantum entanglement") || matchedCMD.includes("physics")) {
      setScreen("topic-deep-dive");
      speakText("Loading Quantum Entanglement detailed deep dive.");
      return;
    }
    if (matchedCMD.includes("go quiz") || matchedCMD.includes("go to quiz") || matchedCMD === "quiz") {
      setScreen("quiz");
      speakText("Initiating adaptive cognitive quiz.");
      return;
    }
    if (matchedCMD.includes("go study plan") || matchedCMD.includes("go plan") || matchedCMD.includes("calendar") || matchedCMD.includes("scheduler")) {
      setScreen("study-plan");
      speakText("Showing your cognitive timeline scheduler.");
      return;
    }
    if (matchedCMD.includes("go analytics") || matchedCMD.includes("go progress") || matchedCMD === "analytics") {
      setScreen("analytics");
      speakText("Opening cognitive metrics analytics suite.");
      return;
    }
    if (matchedCMD.includes("go group") || matchedCMD.includes("go communities") || matchedCMD.includes("communities")) {
      setScreen("communities");
      speakText("Connecting to collaborative study clans.");
      return;
    }
    if (matchedCMD.includes("go voice session") || matchedCMD.includes("go voice") || matchedCMD.includes("tutor") || matchedCMD.includes("socratic")) {
      setScreen("live-voice");
      speakText("Connecting to Socratic voice dialogue tutor.");
      return;
    }

    // Reader Commands
    if (matchedCMD.includes("read topic") || matchedCMD.includes("read context") || matchedCMD.includes("explain screen")) {
      if (activeExplanationText) {
        speakText(`Reading current context. ${activeExplanationText}`);
      } else {
        speakText(`You are on the ${currentScreen} screen. Select a learning track to begin.`);
      }
      return;
    }

    if (matchedCMD.includes("stop speaking") || matchedCMD.includes("stop reading") || matchedCMD.includes("silence")) {
      stopActiveSpeech();
      return;
    }

    // Quiz Options Helper
    if (currentScreen === "quiz" && onVoiceQuizOption) {
      if (matchedCMD.includes("option one") || matchedCMD.includes("option A") || matchedCMD.includes("first")) {
        onVoiceQuizOption(0);
        speakText("Selecting Option A.");
        return;
      }
      if (matchedCMD.includes("option two") || matchedCMD.includes("option B") || matchedCMD.includes("second")) {
        onVoiceQuizOption(1);
        speakText("Selecting Option B.");
        return;
      }
      if (matchedCMD.includes("option three") || matchedCMD.includes("option C") || matchedCMD.includes("third")) {
        onVoiceQuizOption(2);
        speakText("Selecting Option C.");
        return;
      }
      if (matchedCMD.includes("option four") || matchedCMD.includes("option D") || matchedCMD.includes("fourth")) {
        onVoiceQuizOption(3);
        speakText("Selecting Option D.");
        return;
      }
    }

    // Help commands
    if (matchedCMD.includes("help") || matchedCMD.includes("what can i say")) {
      setShowCommands(true);
      speakText("You can navigate anywhere by stating 'go home', 'go dashboard', 'go graph', or 'go quiz'. Simply command me.");
      return;
    }

    triggerToast(`Command unrecognized: "${command}". Say 'help' for support.`);
  };


  return (
    <>
      {/* Alert Banner / Feedback Toast */}
      {alertMsg && (
        <div className="fixed top-20 right-4 z-[9999] bg-white border border-slate-200 shadow-md text-slate-800 text-xs px-4 py-3 rounded-xl flex items-center space-x-2 backdrop-blur-md animate-bounce max-w-sm">
          <MessageSquareCode className="w-4 h-4 text-blue-600 shrink-0" />
          <span className="font-mono font-medium">{alertMsg}</span>
        </div>
      )}

      {/* Main Floating Controller Hub */}
      <div className="fixed bottom-6 right-6 z-[9990] flex items-center space-x-2">
        
        {/* Dynamic Multilingual Voice Configurator Board */}
        {showVoiceConfig && (
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xl backdrop-blur-lg w-80 text-xs text-slate-705 max-h-[460px] overflow-y-auto animate-in fade-in slide-in-from-bottom-4 duration-300 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="font-semibold text-slate-900 flex items-center text-xs uppercase tracking-wider font-mono">
                <Globe className="w-4 h-4 mr-1.5 text-indigo-650 animate-[spin_10s_linear_infinite]" />
                Multilingual Voice Hub
              </span>
              <button
                onClick={() => setShowVoiceConfig(false)}
                className="text-slate-401 hover:text-slate-600 transition-colors cursor-pointer p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Accent Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                Speech Input (Listen Language)
              </label>
              <select
                value={inputLang}
                onChange={(e) => {
                  const targetLang = e.target.value;
                  setInputLang(targetLang);
                  triggerToast(`Voice input language swapped to: ${targetLang}`);
                }}
                className="w-full bg-slate-50 border border-slate-250 rounded-xl p-2.5 text-xs text-slate-850 transition-all font-sans cursor-pointer focus:border-indigo-500"
              >
                <option value="te-IN">🇮🇳 Telugu (తెలుగు - India)</option>
                <option value="hi-IN">🇮🇳 Hindi (हिन्दी - India)</option>
                <option value="kn-IN">🇮🇳 Kannada (ಕನ್ನಡ - India)</option>
                <option value="ta-IN">🇮🇳 Tamil (தமிழ் - India)</option>
                <option value="en-IN">🇮🇳 English (Indian Accent)</option>
                <option value="en-US">🇺🇸 English (US Accent)</option>
                <option value="en-GB">🇬🇧 English (UK Accent)</option>
                <option value="es-ES">🇪🇸 Spanish (Español)</option>
                <option value="fr-FR">🇫🇷 French (Français)</option>
                <option value="de-DE">🇩🇪 German (Deutsch)</option>
                <option value="other">🌐 Custom Input Locale BCPCode</option>
              </select>
            </div>

            {/* Custom input code if 'other' is selected */}
            {inputLang === "other" && (
              <div className="space-y-1">
                <label className="text-[9px] uppercase font-bold text-slate-400 block font-mono">Input Custom BCP-47 Code</label>
                <input
                  type="text"
                  placeholder="e.g., ja-JP, zh-CN, it-IT"
                  onChange={(e) => {
                    const customCode = e.target.value.trim();
                    if (customCode && recognitionRef.current) {
                      recognitionRef.current.lang = customCode;
                    }
                  }}
                  className="w-full bg-slate-50 border border-slate-202 rounded-lg p-2 text-xs text-slate-800 font-mono"
                />
              </div>
            )}

            {/* Voice Engine Output selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                Play Voice Speaker (TTS)
              </label>
              {systemVoices.length === 0 ? (
                <div className="p-2 border border-dashed border-slate-200 text-slate-400 text-center rounded-xl text-[10px] leading-relaxed">
                  Fetching installed device vocals... fallback speaker is active.
                </div>
              ) : (
                <select
                  value={selectedVoiceURI}
                  onChange={(e) => {
                    setSelectedVoiceURI(e.target.value);
                    const name = systemVoices.find((v) => v.voiceURI === e.target.value)?.name || "System Voice";
                    triggerToast(`Active Speaker: ${name}`);
                  }}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl p-2.5 text-xs text-slate-850 transition-all font-sans cursor-pointer focus:border-indigo-500"
                >
                  <option value="">-- Device Default vocalist --</option>
                  <optgroup label="India System Speakers">
                    {systemVoices
                      .filter((v) => v.lang.includes("IN") || v.name.toLowerCase().includes("india") || v.lang.toLowerCase().includes("te") || v.lang.toLowerCase().includes("hi"))
                      .map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          🇮🇳 {v.name} ({v.lang})
                        </option>
                      ))}
                  </optgroup>
                  <optgroup label="International System Speakers">
                    {systemVoices
                      .filter((v) => !v.lang.includes("IN") && !v.name.toLowerCase().includes("india") && !v.lang.toLowerCase().includes("te") && !v.lang.toLowerCase().includes("hi"))
                      .map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          🌐 {v.name} ({v.lang})
                        </option>
                      ))}
                  </optgroup>
                </select>
              )}
            </div>

            {/* Speech rate & parameters sliders */}
            <div className="space-y-3 pt-2.5 border-t border-slate-100">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500">
                  <span className="flex items-center"><Sliders className="w-3 h-3 mr-1 text-slate-400" /> Speed Rate</span>
                  <span className="font-mono text-indigo-650 font-semibold">{voiceRate}x</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.05"
                  value={voiceRate}
                  onChange={(e) => setVoiceRate(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500">
                  <span>Pitch Tone</span>
                  <span className="font-mono text-indigo-650 font-semibold">{voicePitch}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.05"
                  value={voicePitch}
                  onChange={(e) => setVoicePitch(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>

            {/* Demo utterance testing triggers */}
            <button
              onClick={() => speakText("Symmetrical synthesis preview complete. Cognitive mode fully armed.")}
              className="w-full py-2 bg-indigo-50 hover:bg-indigo-110 text-indigo-750 border border-indigo-150 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer text-center block"
            >
              Test Vocal Synthesis
            </button>
          </div>
        )}

        {/* Expanded commands hint panel */}
        {showCommands && (
          <div className="bg-white border border-slate-200 p-4 rounded-2xl shadow-xl backdrop-blur-lg w-80 text-xs text-slate-705 max-h-96 overflow-y-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
              <span className="font-semibold text-slate-900 flex items-center">
                <HelpCircle className="w-3.5 h-3.5 mr-1 text-blue-600" />
                Hands-Free Voice Instructions
              </span>
              <button
                onClick={() => setShowCommands(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-[11px] mb-3 text-slate-400 font-mono leading-relaxed">
              Activate the microphone and speak aloud. Try standard phrasing:
            </p>

            <div className="space-y-3 font-mono">
              <div>
                <h4 className="text-[11px] text-blue-600 font-semibold uppercase tracking-wider mb-1">Navigation</h4>
                <ul className="space-y-1 pl-2 border-l border-blue-200 text-slate-600">
                  <li>"Go home" / "Go landing"</li>
                  <li>"Go dashboard"</li>
                  <li>"Go topic" / "Go quantum physics"</li>
                  <li>"Go knowledge graph"</li>
                  <li>"Go quiz"</li>
                  <li>"Go study plan"</li>
                  <li>"Go analytics"</li>
                  <li>"Go communities"</li>
                  <li>"Go voice tutor"</li>
                </ul>
              </div>

              <div>
                <h4 className="text-[11px] text-emerald-600 font-semibold uppercase tracking-wider mb-1">Active Study</h4>
                <ul className="space-y-1 pl-2 border-l border-emerald-200 text-slate-600">
                  <li>"Read context" <span className="text-[10px] text-slate-405 font-sans italic">(reads details)</span></li>
                  <li>"Stop speaking" <span className="text-[10px] text-slate-405 font-sans italic">(stops voice)</span></li>
                </ul>
              </div>

              {currentScreen === "quiz" && (
                <div>
                  <h4 className="text-[11px] text-rose-600 font-semibold uppercase tracking-wider mb-1">Quiz Responding</h4>
                  <ul className="space-y-1 pl-2 border-l border-rose-200 text-slate-600">
                    <li>"Option one" / "Option two"</li>
                    <li>"Option three" / "Option four"</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Floating Actions Strip */}
        <div className="flex items-center bg-white border border-slate-200 px-3.5 py-2.5 rounded-full shadow-lg backdrop-blur-md space-x-3">
          {/* Multilingual Config Globe Button */}
          <button
            onClick={() => {
              setShowVoiceConfig(!showVoiceConfig);
              setShowCommands(false);
            }}
            className={`transition-colors p-1 flex items-center justify-center cursor-pointer ${showVoiceConfig ? "text-indigo-650" : "text-slate-400 hover:text-slate-700"}`}
            title="Configure Multilingual Input Accent and Speaker Vocalist"
          >
            <Globe className={`w-5 h-5 ${showVoiceConfig ? "animate-spin-slow text-indigo-600" : ""}`} />
          </button>

          {/* Help Button */}
          <button
            onClick={() => {
              setShowCommands(!showCommands);
              setShowVoiceConfig(false);
            }}
            className={`transition-colors p-1 flex items-center justify-center cursor-pointer ${showCommands ? "text-blue-650" : "text-slate-400 hover:text-slate-700"}`}
            title="Voice help commands card"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Sound Mute (TTS) Button */}
          <button
            onClick={() => {
              const nextMuted = !isMuted;
              setIsMuted(nextMuted);
              if (nextMuted) {
                stopActiveSpeech();
              } else {
                speakText("Voice narrator active.");
              }
            }}
            className="text-slate-400 hover:text-slate-700 transition-colors p-1 cursor-pointer"
            title={isMuted ? "Unmute Socratic explanations" : "Mute audio speak-back"}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-500" /> : <Volume2 className="w-5 h-5 text-blue-600 animate-pulse" />}
          </button>

          <span className="w-[1px] h-5 bg-slate-200" />

          {/* Microphone Controller Trigger Orb */}
          <button
            onClick={toggleListening}
            className={`cursor-pointer rounded-full p-3 transition-all duration-300 ${
              isListening
                ? "bg-emerald-600 text-white animate-pulse shadow-md hover:bg-emerald-550 scale-105"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
            }`}
            title={isListening ? "Listening... click to pause" : "Click to activate speech recognition"}
          >
            {isListening ? (
              <div className="relative">
                <Mic className="w-5 h-5 animate-[ping_1.5s_infinite_ease-in-out_200ms]" />
                <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-slate-900 animate-pulse" />
              </div>
            ) : (
              <MicOff className="w-5 h-5 text-slate-100" />
            )}
          </button>
        </div>
      </div>
    </>
  );
};
