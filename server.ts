import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let ai: GoogleGenAI | null = null;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("System: GoogleGenAI client successfully initialized.");
  } catch (err) {
    console.error("System: Failed to initialize GoogleGenAI client:", err);
  }
} else {
  console.warn("System: GEMINI_API_KEY is not defined in environment. Running in sandbox simulation mode.");
}

// ----------------------
// API Routes
// ----------------------

// Socratic Guidance Endpoint
app.post("/api/gemini/socratic", async (req, res) => {
  const { messages, topic, personality = "Socratic" } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid parameters. 'messages' array is required." });
  }

  // Get current user query
  const lastUserMessage = messages[messages.length - 1]?.text || "";

  // Dynamic system rules based on personality
  let personaPrompt = "";
  if (personality === "Encouraging") {
    personaPrompt = "You are an enthusiastic study coach. Respond with extreme warmth, encouragement, and absolute clarity. Break concepts down using positive praise. Keep answers simplified, and ask a confidence-boosting follow-up question.";
  } else if (personality === "Direct") {
    personaPrompt = "You are a highly precise, dry, clinical technical expert. Deliver direct, dense, jargon-accurate technical information immediately. Do not use filler or friendly remarks. Under 3 sentences.";
  } else {
    // Socratic (Default)
    personaPrompt = "You are a strict Socratic tutor. NEVER provide answers directly. Instead, identify the user's assumption, point out a subtle contradiction or query, and ask a single guided, stimulating question that leads them to discover the truth on their own. Keep your responses under 3 sentences.";
  }

  const systemInstruction = `${personaPrompt} You are teaching the topic "${topic || 'General Science'}". Maintain conversational continuity based on the recent messages.`;

  // Fallback simulator if Gemini key is missing
  if (!ai) {
    const fallbacks: Record<string, string[]> = {
      Socratic: [
        "That is an interesting starting point. If spin collapses upon observation, what do you think is changing physically in the particle when it meets the light of our detector?",
        "Consider what it means for two particles to share a single wave function. If they are one system, is there actually any physical distance between them in the quantum grid?",
        "What does it mean for a state to be 'undetermined'? Does the spin exist as a solid coordinate before we look, or is it merely a probability wave wait to dissolve?",
      ],
      Encouraging: [
        "Superb question! You are doing absolutely fantastic tackling these quantum concepts. Let's think of it as two friends sharing a deep cosmic secret. What do you think happens when one of them whispers it?",
        "Spot on! Your brain is literally building high-speed myelin pathways right now. Just remember, every struggle with quantum states is a step toward massive cognitive expansion!",
      ],
      Direct: [
        "Superposition is governed by linear combination vectors in a Hilbert space. Measurement operates as a projection operator, reducing the state vector onto an eigenstate.",
        "Entanglement correlations are absolute and non-local. Bell's theorem mathematically excludes local hidden variable theories as explanations for observed correlation indices.",
      ]
    };
    
    const choices = fallbacks[personality as string] || fallbacks.Socratic;
    const randomIndex = Math.abs(lastUserMessage.length + messages.length) % choices.length;
    const responseText = choices[randomIndex];

    return res.json({
      text: `[Simulation (No API Key)] ${responseText}`,
      simulator: true
    });
  }

  try {
    // Pack messages formatted for Gemini chat
    // The simple api uses generateContent with structural strings or chats
    // Let's build a clean combined prompt string with history to pass to generateContent
    let contextStr = "Conversation history:\n";
    messages.slice(-5).forEach((m: any) => {
      contextStr += `${m.sender === "user" ? "Student" : "Tutor"}: ${m.text}\n`;
    });
    contextStr += `Student (latest query): ${lastUserMessage}\nTutor reply:`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contextStr,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      text: response.text || "I'm contemplating. Could you rephrase your inquiry?",
      simulator: false
    });
  } catch (error: any) {
    console.error("Gemini API Error in socratic route:", error);
    res.json({
      text: "[Error] The Socratic Core is experiencing static. Let's try reflecting on the concept of superposition yourself: what is the fundamental barrier to absolute observation?",
      error: error.message
    });
  }
});

// Feynman Simplified Explainer Endpoint
app.post("/api/gemini/explain", async (req, res) => {
  const { concept, difficulty = "Beginner" } = req.body;

  if (!concept) {
    return res.status(400).json({ error: "Missing concept parameter." });
  }

  const systemInstruction = `You are a legendary physicist who uses the Feynman Technique. Explain the concept "${concept}" at the target level: "${difficulty}". 
  - If Beginner: Use highly imaginative, real-world, child-friendly metaphorical models. Absolutely no heavy math or esoteric terms.
  - If Intermediate: Balance real-world visuals with actual physical mechanisms. Describe the mechanism clearly.
  - If Advanced: Go deep into the technical, physical variables, mentioning wave functions, states, or mathematical implications but retaining the core intuitive clarity.
  Always deliver your output structured with three concise sections: 
  1. The Core Essence (1 sentence)
  2. The intuitive Metaphor / Analogy (1 paragraph)
  3. The Breakthrough realization (2 sentences)`;

  if (!ai) {
    const dummyAnalogies: Record<string, string> = {
      "particle-pairing": `### The Core Essence
When particles are born in the same quantum interaction, their physical variables are bound together in a single system.

### The Metaphor
Imagine a pair of magic shoes inside separate boxes. When you open box A and see a left shoe, box B immediately contains the right shoe, even if box B is sitting all the way on Mars and we haven't opened it yet.

### Breakthrough Realization
The particles are not communicating across distances. They are parts of a singular description that defies space.`,
      
      "superposition": `### The Core Essence
A particle exists as a blur of multiple possibilities at once until an active measurement forces it to snap into a single reality.

### The Metaphor
Think of a spinning top or a coin turning of high speed. While spinning, is it showing heads or tails? It is a moving mixture of both possibilities. It is only when you slap your hand down to stop the spin that it decides to be one static side.

### Breakthrough Realization
Reality at the micro-scale is not solid but a canvas of potential. Finding the path requires understanding the probabilities before they land.`,

      "spatial-separation": `### The Core Essence
The entangled relationship between particles persists instantaneously without decay, even when separated by light-years.

### The Metaphor
Imagine two synchronized clocks on different galaxies. If you shift the gear of one, the gear of the other shifts in immediate harmony, violating our standard understanding of local physical signals.

### Breakthrough Realization
Space is an emergent property. On a fundamental level, quantum objects remain connected beyond the limits of physical distance.`
    };

    const cleanConceptStr = String(concept).toLowerCase().replace(/\s+/g, '-');
    const matchedKey = Object.keys(dummyAnalogies).find(k => cleanConceptStr.includes(k)) || "superposition";
    const fallbackText = dummyAnalogies[matchedKey];

    return res.json({
      text: `[Simulation (No API Key)]\n\n${fallbackText}`,
      simulator: true
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Explain "${concept}" for a ${difficulty} level learner.`,
      config: {
        systemInstruction,
        temperature: 0.6,
      },
    });

    res.json({
      text: response.text,
      simulator: false
    });
  } catch (error: any) {
    console.error("Gemini API Error in explain route:", error);
    res.json({
      text: "[Error] Socratic Feynman engine encountered a local disruption.",
      error: error.message
    });
  }
});

// 1. AI Flashcard Desk Generator & SRS Builder
app.post("/api/gemini/generate-flashcards", async (req, res) => {
  const { topic } = req.body;
  if (!topic) return res.status(400).json({ error: "Missing 'topic' parameter." });

  if (!ai) {
    // Simulator fallback
    const mockCards = [
      { id: "mc-1", question: `How is the primary function of ${topic} defined?`, answer: `It represents the foundation of the system, defining the core operations, initial states, and boundaries within which ${topic} behaves.` },
      { id: "mc-2", question: `What is a common misconception about ${topic}?`, answer: `Many believe it is completely isolated, but in reality, it relies on complex external feedback loops and environmental parameters.` },
      { id: "mc-3", question: `What are the critical dependencies involved in ${topic}?`, answer: `It requires high-fidelity input variables, structured constraints, and proper error correction layers to maintain absolute stability.` },
      { id: "mc-4", question: `How does ${topic} optimize energy/performance efficiency?`, answer: `By minimizing redundant sub-routines, caching intermediate outcomes, and focusing resources dynamically where density is needed.` },
      { id: "mc-5", question: `What is the ultimate breakthrough significance of ${topic}?`, answer: `It allows us to scale complex paradigms with extreme predictability, establishing a clear link between fundamental concepts and real-world outcomes.` }
    ];
    return res.json({ cards: mockCards, simulator: true });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate 5 highly effective spacing flashcards (Front/Back questions and answers) about the topic "${topic}". Keep questions punchy and answers clear. Return a list of objects with custom ids.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              answer: { type: Type.STRING }
            },
            required: ["id", "question", "answer"]
          }
        },
        temperature: 0.7,
      }
    });

    const cards = JSON.parse(response.text || "[]");
    res.json({ cards, simulator: false });
  } catch (error: any) {
    console.error("Gemini Flashcard API Error:", error);
    res.status(500).json({ error: "Fail to build flashcards from system: " + error.message });
  }
});

// 2. AI Syllabus & Micro-Curriculum Architect
app.post("/api/gemini/generate-curriculum", async (req, res) => {
  const { goal, days = 3 } = req.body;
  if (!goal) return res.status(400).json({ error: "Missing learning goal / target." });

  if (!ai) {
    const mockBlocks = Array.from({ length: days }).map((_, i) => ({
      id: `m-block-${i + 1}`,
      title: `Day ${i + 1}: Foundations of ${goal}`,
      duration: "45 mins",
      startTime: `${10 + i}:00`,
      day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i % 7],
      category: goal,
      status: "Upcoming",
      color: "bg-blue-50 text-blue-700 hover:bg-blue-100"
    }));
    return res.json({ blocks: mockBlocks, simulator: true });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create an intensive, step-by-step learning syllabus containing exactly ${days} study blocks to achieve the goal: "${goal}". Each block must represent an elegant, highly productive learning session.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING, description: "Clear, descriptive, motivating study session title" },
              duration: { type: Type.STRING, description: "e.g., '45 mins', '1 hr'" },
              startTime: { type: Type.STRING, description: "e.g., '10:00', '15:15'" },
              day: { type: Type.STRING, description: "Three-letter day of the week, e.g. 'Mon', 'Tue'" },
              category: { type: Type.STRING, description: "Target discipline category" }
            },
            required: ["id", "title", "duration", "startTime", "day", "category"]
          }
        },
        temperature: 0.7,
      }
    });

    const blocks = JSON.parse(response.text || "[]").map((item: any) => ({
      ...item,
      status: "Upcoming",
      color: "bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-indigo-700"
    }));

    res.json({ blocks, simulator: false });
  } catch (error: any) {
    console.error("Gemini Curriculum API Error:", error);
    res.status(500).json({ error: "Fail to build curriculum calendar: " + error.message });
  }
});

// 3. AI Cognitive Gap Spotter & Analytical Diagnostic
app.post("/api/gemini/spot-gaps", async (req, res) => {
  const { explanation, concept } = req.body;
  if (!explanation) return res.status(400).json({ error: "Missing explanation text." });

  if (!ai) {
    const isVeryShort = explanation.length < 30;
    const strength = isVeryShort ? 35 : Math.min(85, Math.max(45, (explanation.length % 50) + 40));
    const finalGaps = isVeryShort 
      ? ["Oversimplification", "Missing operational variables", "Absence of system constraints"]
      : ["Misses detailed error handling scenarios", "Does not capture latency limitations of the medium"];

    return res.json({
      strength,
      gaps: finalGaps,
      materials: `Refine your understanding of "${concept || 'this concept'}". Review core documentations and design trade-offs under high scalable load.`,
      simulator: true
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `The student explains what they understand about "${concept}": "${explanation}". Spot cognitive flaws, oversimplification, or critical gaps in their explanation. Return a JSON report.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strength: { type: Type.INTEGER, description: "A calculated comprehension rating from 0 to 100 based on accuracy" },
            gaps: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of precise blindspots or misconceptions discovered" 
            },
            materials: { type: Type.STRING, description: "Targeted corrective lesson notes and resources to bridge the gaps or fix misunderstandings" }
          },
          required: ["strength", "gaps", "materials"]
        },
        temperature: 0.6,
      }
    });

    const diagnostic = JSON.parse(response.text || "{}");
    res.json({ ...diagnostic, simulator: false });
  } catch (error: any) {
    console.error("Gemini Gap Spotter API Error:", error);
    res.status(500).json({ error: "Fail to analyze explanation: " + error.message });
  }
});

// 4. AI Visual Metaphor Analogy & Metaphor Cartoonist
app.post("/api/gemini/visual-metaphor", async (req, res) => {
  const { concept } = req.body;
  if (!concept) return res.status(400).json({ error: "Missing concept text." });

  // Generate a text-based metaphor using gemini-3.5-flash first
  let metaphorText = "";
  let promptForDraw = "";

  if (!ai) {
    // Simulator fallback
    metaphorText = `Think of "${concept}" as a giant busy airport hub. Planes (data packets) land on different runways based on flight controls, keeping the entire transport network in absolute equilibrium without crashes.`;
    return res.json({
      metaphor: metaphorText,
      imgUrl: null, // Client will render a beautiful modern geometric SVG placeholder
      simulator: true
    });
  }

  try {
    const responseText = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate an extraordinarily intuitive and highly visual metaphor or analogy for the dry science/tech concept "${concept}". Also, outline a precise graphic design prompt (1 sentence) that represents this metaphor.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metaphor: { type: Type.STRING, description: "The vivid, descriptive analogy explained in 3-4 warm, clear sentences." },
            graphicPrompt: { type: Type.STRING, description: "A highly clear graphic design prompt suitable for drawing/image generation, describing a simple metaphor schematic" }
          },
          required: ["metaphor", "graphicPrompt"]
        }
      }
    });

    const parsed = JSON.parse(responseText.text || "{}");
    metaphorText = parsed.metaphor || `An elegant model representing the flow of ${concept}.`;
    promptForDraw = parsed.graphicPrompt || `A minimalist vector icon representing ${concept}`;

    // Now, call image generation API using gemini-2.5-flash-image
    let imgUrl = null;
    try {
      const responseImg = await ai.models.generateContent({
        model: "gemini-2.5-flash-image",
        contents: {
          parts: [{ text: `${promptForDraw}. High resolution concept thumbnail, minimalist flat design, blue and clinical theme, isolated clean white background` }]
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          }
        }
      });

      if (responseImg.candidates?.[0]?.content?.parts) {
        for (const part of responseImg.candidates[0].content.parts) {
          if (part.inlineData?.data) {
            imgUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }
    } catch (imgErr) {
      console.warn("Failed to generate Metaphor Image using gemini-2.5-flash-image:", imgErr);
    }

    res.json({
      metaphor: metaphorText,
      imgUrl: imgUrl,
      simulator: false
    });
  } catch (error: any) {
    console.error("Gemini Visual Metaphor API Error:", error);
    res.status(550).json({ error: "Fail to build metaphor analogy: " + error.message });
  }
});

// 5. AI Socratic vs Machiavellian Dual-Agent Debate Arena
app.post("/api/gemini/dual-debate", async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "Missing controversial question." });

  if (!ai) {
    const mockDialog = [
      {
        speaker: "Socrates",
        text: `We must ask ourselves: what is the fundamental moral virtue of this issue? If we accelerate without examining the underlying truth, are we actually advancing, or just moving blindly? Let us define what is truly 'good' here.`
      },
      {
        speaker: "Machiavelli",
        text: `Virtue is useless without power. The reality of human affairs is governed by outcomes, order, and control. This technology is a lever of influence; those who control the rules define what is 'good'. We must focus on the concrete strategic advantage, not abstract ideals.`
      }
    ];
    return res.json({
      question,
      dialog: mockDialog,
      analysis: `The debate highlights a structural tension: Socrates demands logical consistency and moral alignment, whereas Machiavelli looks strictly at the distribution of resources, power dynamics, and actual physical outcomes.`,
      simulator: true
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate a brief, fascinating Socratic dialogue regarding this query: "${question}". Let two legendary personas argue: Socrates (advocating moral introspection, truth, and questioning assumptions) and Machiavelli (advocating pragmatic realism, power, stability, and results). Deliver a structured JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            dialog: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  speaker: { type: Type.STRING, description: "Either 'Socrates' or 'Machiavelli'" },
                  text: { type: Type.STRING, description: "Their concise, witty argument (2-3 sentences)" }
                },
                required: ["speaker", "text"]
              }
            },
            analysis: { type: Type.STRING, description: "A high-level synthesis of their opposing perspectives." }
          },
          required: ["question", "dialog", "analysis"]
        },
        temperature: 0.8,
      }
    });

    const debate = JSON.parse(response.text || "{}");
    res.json({ ...debate, simulator: false });
  } catch (error: any) {
    console.error("Gemini Dual Debate API Error:", error);
    res.status(500).json({ error: "Fail to build debate transcript: " + error.message });
  }
});

// 6. AI Dynamic Quiz Question Generator
app.post("/api/gemini/generate-questions", async (req, res) => {
  const { topicId, topicTitle } = req.body;
  if (!topicId || !topicTitle) {
    return res.status(400).json({ error: "Missing 'topicId' or 'topicTitle' inside body parameter." });
  }

  if (!ai) {
    // Simulator fallback questions
    const mockQuestions = [
      {
        id: `q-gen-${topicId}-1-${Date.now()}`,
        topicId: topicId,
        question: `In advanced applications, how does the fundamental paradigm of ${topicTitle} react during intensive load triggers?`,
        options: [
          "It undergoes rapid systemic collapse without error mitigation schemas",
          "It dynamically adapts its structural frequencies through negative-feedback correction models",
          "It remains completely static and immutable, resisting external states",
          "It transfers all processing indices to lower priority background threads"
        ],
        correctIndex: 1,
        explanation: `Systems implementing ${topicTitle} adapt by scaling and adjusting operational parameter spaces dynamically to withstand high load demands, maintaining core synaptic integrity.`,
        hint: `Think about how standard bio-cognitive or soft-computing systems self-moderate under severe pressure.`
      },
      {
        id: `q-gen-${topicId}-2-${Date.now()}`,
        topicId: topicId,
        question: `What is a common bottleneck hindering optimal performance or throughput within active ${topicTitle} environments?`,
        options: [
          "Node alignment density and synchronization latency factors",
          "Excessive energy conservation thresholds on secondary core pathways",
          "The absence of detailed system-internal logging structures",
          "Incompatible hardware standard standards of legacy computing units"
        ],
        correctIndex: 0,
        explanation: `Precision within ${topicTitle} is heavily gated by how closely aligned and quickly synchronized the active nodes are, avoiding latency and signal deterioration.`,
        hint: `Consider how connection speed and signal harmony between nearby units is prioritized.`
      },
      {
        id: `q-gen-${topicId}-3-${Date.now()}`,
        topicId: topicId,
        question: `How is the integrity of ongoing state transformations in ${topicTitle} mathematically or structurally safeguarded?`,
        options: [
          "By employing external mechanical isolators on peripheral gears",
          "Using redundant, multi-layered parity checks and high-fidelity confirmation pathways",
          "Through deliberate reduction of processing cycles down to 1Hz",
          "By forcing manual human validation offsets on every sub-calculation"
        ],
        correctIndex: 1,
        explanation: `Safeguarding transformation properties requires structured error-checking checks and high-fidelity pathways that secure states during transfer stages.`,
        hint: `Recall how critical digital networks verify perfect copies or correct micro-fluctuations on the fly.`
      }
    ];

    return res.json({ questions: mockQuestions, simulator: true });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate exactly 3 challenging multiple-choice quiz questions focusing on the deep-dive concepts of the topic "${topicTitle}" (linked topicId: "${topicId}"). Each must have exactly 4 options, a correctIndex (integer from 0 to 3 pointing to the correct choice), a helpful hint, and a logical, educational explanation. Ensure options are distinct.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "A simple unique random string ID for this question" },
              topicId: { type: Type.STRING, description: "Must match the provided topicId EXACTLY" },
              question: { type: Type.STRING, description: "A challenging, precise multiple-choice question sentence" },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of exactly 4 plausible choices/options"
              },
              correctIndex: { type: Type.INTEGER, description: "The correct zero-based option index (0, 1, 2, or 3)" },
              explanation: { type: Type.STRING, description: "A deep Socratic explanation elucidating why the chosen option is correct" },
              hint: { type: Type.STRING, description: "A subtle, clever hint guiding the learner toward the correct answer" }
            },
            required: ["id", "topicId", "question", "options", "correctIndex", "explanation", "hint"]
          }
        },
        temperature: 0.7,
      }
    });

    const parsedQuestions = JSON.parse(response.text || "[]").map((q: any, i: number) => ({
      ...q,
      id: q.id || `q-gemini-${topicId}-${i}-${Date.now()}`,
      topicId: topicId // Ensure it strictly binds
    }));

    res.json({ questions: parsedQuestions, simulator: false });
  } catch (err: any) {
    console.error("Gemini Generate-Questions API Failure:", err);
    res.status(500).json({ error: "Fail to compile quiz questions from Gemini: " + err.message });
  }
});

// 7. AI Feynman Notes Refiner
app.post("/api/gemini/refine-notes", async (req, res) => {
  const { notes, topicTitle } = req.body;
  if (!notes || !topicTitle) {
    return res.status(400).json({ error: "Missing 'notes' or 'topicTitle' in the request body." });
  }

  if (!ai) {
    const mockAnalysis = {
      topicTitle: topicTitle,
      conceptClarityScore: 82,
      cognitiveGaps: [
        `Relies heavily on general terms rather than specifying how active physical parameters interact in ${topicTitle}.`,
        "Omitted the neural pathway myelination sheathing sequence or probability vector limits in measurement."
      ],
      correctionAndPolish: `Your takeaway for "${topicTitle}" is structured beautifully but could benefit from higher conceptual precision. Ensure you emphasize that the transition from chaos to stability is non-local or highly consolidated.`,
      derivedRetentionRule: `FEYNMAN CRITICAL: Fast pathways require high focused stimulation first before sleep consolidation handles the pruning.`,
      suggestedChallengeQuestion: `True or False: Under ${topicTitle}, does the observer physically inject light indices that pre-determine the spin in advance?`,
      expectedAnswer: "False. The observer's measurement collapses the existing superposition wave function, but does not pre-determine or 'force' a biased spin value; the outcome remains mathematically random."
    };
    return res.json({ analysis: mockAnalysis, simulator: true });
  }

  try {
    const promptText = `Review the following student's Feynman technique notes/takeaways for the topic with title "${topicTitle}":
    ---
    "${notes}"
    ---
    Identify cognitive gaps, misconceptions or oversimplifications. Award a conceptClarityScore (integer 0-100). Offer a beautiful Socratic correction/polish, a derivedRetentionRule (like a mnemonic, memory rule, or flashcard definition), and a suggestedChallengeQuestion to test them, alongside the expectedAnswer.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topicTitle: { type: Type.STRING },
            conceptClarityScore: { type: Type.INTEGER, description: "Score from 0 to 100 capturing the depth and accuracy of the notes" },
            cognitiveGaps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of absolute maximum 2 high-fidelity cognitive gaps, blindspots or assumptions detected"
            },
            correctionAndPolish: { type: Type.STRING, description: "A beautifully elegant, constructive Socratic explanation that polishes and corrects their notes" },
            derivedRetentionRule: { type: Type.STRING, description: "A witty, memorable memory rule or custom mnemonic summarizing the concept" },
            suggestedChallengeQuestion: { type: Type.STRING, description: "A stimulating question to directly verify their logic based on their notes" },
            expectedAnswer: { type: Type.STRING, description: "The precise correct answer to the challenge question" }
          },
          required: ["topicTitle", "conceptClarityScore", "cognitiveGaps", "correctionAndPolish", "derivedRetentionRule", "suggestedChallengeQuestion", "expectedAnswer"]
        },
        temperature: 0.7,
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json({ analysis: parsed, simulator: false });
  } catch (err: any) {
    console.error("Gemini Refine-Notes API Failure:", err);
    res.status(500).json({ error: "Fail to refine study notes query: " + err.message });
  }
});

// App Health status
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", aiConfigured: !!ai });
});

// ----------------------
// Vite Middleware / Static Serving
// ----------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("System: Registering Vite Dev Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("System: Serving production build static files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`System: CogniStream server listening on http://localhost:${PORT}`);
  });
}

startServer();
