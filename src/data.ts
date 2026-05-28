import { Topic, QuizQuestion, LearningTrack, GraphNode, GraphEdge, TimelineBlock, CognitiveGap, StudyGroup, LeaderboardUser } from "./types";

export const MOTIVATIONAL_QUOTES = [
  "True mastery is the transition from memorization to intuition.",
  "When you explain a concept to a child, you truly understand it yourself.",
  "Spaced repetition leverages the brain's natural synaptic pruning.",
  "Socratic inquiry guides you to discover the answer already within you.",
  "Cognitive momentum is built one deep focus block at a time."
];

export const INITIAL_TOPICS: Topic[] = [
  {
    id: "quantum-entanglement",
    title: "Quantum Entanglement",
    category: "Quantum Physics",
    difficulty: "Hard",
    estimatedTime: "25 min",
    toc: ["Particle Pairing", "Quantum Superposition", "Spatial Separation", "Spooky Action", "Modern Cryptography"],
    introduction: "Quantum entanglement is a physical phenomenon that occurs when a pair or group of particles are generated, interact, or share spatial proximity in such a way that the quantum state of each particle cannot be described independently of the state of the others, even when the particles are separated by a large distance.",
    subConcepts: [
      {
        id: "particle-pairing",
        title: "Particle Pairing",
        shortDesc: "Two particles sharing a singular origin and bound quantum state.",
        fullDesc: "When particles are born in the same quantum interaction—such as a single photon split by a crystal into a pair—their quantum properties (like spin, polarization, or momentum) are linked inextricably from birth. They are described by a single, unified wave function.",
        difficulty: "Beginner",
        analogies: [
          "Imagine a pair of gloves separated into two identical closed boxes. If you open one box and find a left-handed glove, you instantly know the other box contains the right-handed glove, regardless of where that second box has been traveled."
        ]
      },
      {
        id: "superposition",
        title: "Quantum Superposition",
        shortDesc: "Particles existing in multiple potential states simultaneously until observed.",
        fullDesc: "Until an active observation or measurement forces a particle to resolve its state, it exists in a statistical superposition of spins (both spin-up and spin-down simultaneously). The wave function holds the probability amplitudes for all potential states.",
        difficulty: "Intermediate",
        analogies: [
          "A spinning coin is neither heads nor tails. It is a blur of both probabilities at once. Standard physics describes the state *after* the coin lands; quantum physics is the study of the coin while it is still spinning."
        ]
      },
      {
        id: "spatial-separation",
        title: "Spatial Separation",
        shortDesc: "The persistence of paired states across light-years of distance.",
        fullDesc: "According to standard quantum mechanics, the entanglement correlation is maintained regardless of distance. If one entangled photon is kept on Earth and the other is fired to Mars, measuring the Earth photon's spin as 'Up' collapses the Martian photon's wave function instantly into 'Down'. This occurs at speed exceeding the speed of light.",
        difficulty: "Advanced",
        analogies: [
          "Imagine two magical dice located on opposite sides of the universe. Whenever you roll the first one and it lands on a 6, the other one immediately stops rolling and displays a 1, even if there is absolutely no physical wire or signal traveling between them."
        ]
      }
    ]
  },
  {
    id: "neuroplasticity",
    title: "Neuroplasticity & Focus",
    category: "Cognitive Science",
    difficulty: "Medium",
    estimatedTime: "15 min",
    toc: ["Synaptic Pruning", "Myelination Speed", "Acetylcholine Gating", "Structural Adaptations"],
    introduction: "Neuroplasticity is the brain's ability to reorganize itself by forming new neural connections throughout life. It allows neurons in the brain to adjust their activities in response to new situations, changes in environment, or learning experiences.",
    subConcepts: [
      {
        id: "synaptic-pruning",
        title: "Synaptic Pruning",
        shortDesc: "The cerebral cleanup that strengthens efficient pathways.",
        fullDesc: "Your brain continuously prunes weak or underutilized dendritic connections to allocate resources to high-intensity pathways that are frequently triggered. Use it or lose it meets biological architecture.",
        difficulty: "Beginner",
        analogies: [
          "Think of a gardener clipping away overgrown, weak branches so the main vines can receive maximum sunlight and nutrients. The brain simplifies itself to become more powerful."
        ]
      },
      {
        id: "acetylcholine-gating",
        title: "Acetylcholine Gating",
        shortDesc: "The neurochemical marker that flags current experience for permanent storage.",
        fullDesc: "During deep, targeted focus, your basal forebrain releases acetylcholine. This neurotransmitter acts as a high-accuracy spotlight, chemically highlighting active synapses so they are primed for modification during deep sleep phases.",
        difficulty: "Intermediate",
        analogies: [
          "Consider acetylcholine as a wet, orange highlighter pen. When you pay intense focus, you are physically highlighting lines of experience so that when sleep comes, the brain's scanner knows exactly what nodes to upgrade."
        ]
      }
    ]
  }
];

export const INITIAL_QUESTIONS: QuizQuestion[] = [
  // Quantum Entanglement Questions
  {
    id: "q-qe-1",
    topicId: "quantum-entanglement",
    question: "When measuring one particle of an entangled spin-entangled pair, how fast does the second particle's state collapse?",
    options: [
      "At the Speed of Light",
      "Instantly (Faster than Light)",
      "Depending on the gravitational wave index",
      "Only after a brief measurement decay period (approx. 5ns)"
    ],
    correctIndex: 1,
    explanation: "Entanglement collapse is instantaneous. Experiments have proven that this correlation transmits at least 10,000 times faster than speed of light, implying that quantum states resolve non-locally without light-speed communication limits.",
    hint: "Think about Einstein's 'Spooky action at a distance' which frustrated him precisely because it defied the light-speed barrier."
  },
  {
    id: "q-qe-2",
    topicId: "quantum-entanglement",
    question: "Which of the following is an accurate description of a Quantum Superposition?",
    options: [
      "A fast oscillation between two discrete physical locations.",
      "The state where a particle has physical properties that are simultaneously indeterminate and exist as a probability wave.",
      "An extreme gravitational field holding particles at absolute zero energy.",
      "A technique to increase computing bandwidth using copper alloy wires."
    ],
    correctIndex: 1,
    explanation: "Superposition represents a state where particles possess multiple potential values for physical variables simultaneously, modeled as a complex probability amplitude, resolving to a single state only upon measurement.",
    hint: "Think of the coin metaphor: while it is spinning, is it heads or tails?"
  },
  {
    id: "q-qe-3",
    topicId: "quantum-entanglement",
    question: "Why can't quantum entanglement be used to transmit real-world binary messages faster than light?",
    options: [
      "Because the measurement results themselves are random and require a classical channel to decode.",
      "Because the particles decay too quickly inside vacuum tubes.",
      "Because entanglement only works for sub-atomic particles within liquid helium.",
      "Because cosmic radiation forces the wave function to split into dark energy."
    ],
    correctIndex: 0,
    explanation: "Even though the state collapse is instant, the observer on the receiving end only sees random noise (e.g. random spins up/down) until the sending observer tells them what measurements were performed via a traditional, sub-light-speed classical signal.",
    hint: "Measurements are random. If you see a 'down' spin, was it collapsed by you or your partner? There is no way to know without a text or call!"
  },

  // Neuroplasticity Questions
  {
    id: "q-np-1",
    topicId: "neuroplasticity",
    question: "Which neuromodulator is released by the basal forebrain to act as a chemical highlight for neuroplastic focus?",
    options: [
      "Dopamine",
      "Acetylcholine",
      "Serotonin",
      "Melatonin"
    ],
    correctIndex: 1,
    explanation: "Acetylcholine gates sensory perception and focus, marking the current synapses as structurally significant for modification during neural consolidation in sleep.",
    hint: "It acts as the 'spotlight' neurochemical rather than the reward-oriented dopamine."
  },
  {
    id: "q-np-2",
    topicId: "neuroplasticity",
    question: "What is Myelination and how does it affect learning speed?",
    options: [
      "The secretion of dopamine which overrides sleep cycles.",
      "The growth of fatty sheath protection around axon paths, accelerating signal transfer up to 100x.",
      "The chemical decay of redundant memory sectors in the prefrontal cortex.",
      "A meditative breathing technique targeting the amygdala."
    ],
    correctIndex: 1,
    explanation: "Myelin sheaths act like high-speed rubber insulation. The more a neural pathway is stimulated, the more layers of myelin wrap around it, increasing speed and efficiency of future thoughts along that route.",
    hint: "Think of upgrading a copper dial-up wire to a fiber-optic cable."
  }
];

export const INITIAL_TRACKS: LearningTrack[] = [
  {
    id: "quantum-physics",
    title: "Quantum Physics & Mechanics",
    progress: 68,
    totalTopics: 12,
    mastered: 8,
    color: "from-blue-500 to-indigo-600",
    category: "STEM"
  },
  {
    id: "cognitive-neuroscience",
    title: "Cognitive Neuroscience",
    progress: 84,
    totalTopics: 10,
    mastered: 8,
    color: "from-emerald-500 to-teal-600",
    category: "Bio-Sciences"
  },
  {
    id: "statistics-math",
    title: "Advanced Statistics & Probability",
    progress: 42,
    totalTopics: 15,
    mastered: 6,
    color: "from-amber-500 to-orange-600",
    category: "Mathematics"
  },
  {
    id: "neural-nets",
    title: "Neural Networks & Deep Learning",
    progress: 55,
    totalTopics: 8,
    mastered: 4,
    color: "from-pink-500 to-rose-600",
    category: "Computer Science"
  }
];

export const INITIAL_NODES: GraphNode[] = [
  { id: "quantum-physics", label: "Quantum Physics", category: "Core", mastery: 85, size: 28, x: 200, y: 150 },
  { id: "superposition", label: "Superposition", category: "Quantum Physics", mastery: 72, size: 22, x: 120, y: 80 },
  { id: "entanglement", label: "Entanglement", category: "Quantum Physics", mastery: 65, size: 24, x: 280, y: 100 },
  { id: "wave-theory", label: "Wave Mechanics", category: "Quantum Physics", mastery: 90, size: 20, x: 100, y: 220 },
  { id: "cryptography", label: "Quantum Crypto", category: "Applied", mastery: 40, size: 22, x: 300, y: 220 },
  { id: "linear-algebra", label: "Linear Algebra", category: "Math", mastery: 95, size: 26, x: 200, y: 320 },
  { id: "probabilities", label: "Probability Spaces", category: "Math", mastery: 80, size: 20, x: 320, y: 310 },
  { id: "phenomenology", label: "Phenomenology Basis", category: "Philosophy", mastery: 30, size: 18, x: 80, y: 310 }
];

export const INITIAL_EDGES: GraphEdge[] = [
  { source: "quantum-physics", target: "superposition" },
  { source: "quantum-physics", target: "entanglement" },
  { source: "quantum-physics", target: "wave-theory" },
  { source: "superposition", target: "cryptography" },
  { source: "entanglement", target: "cryptography" },
  { source: "linear-algebra", target: "quantum-physics" },
  { source: "linear-algebra", target: "probabilities" },
  { source: "probabilities", target: "entanglement" },
  { source: "phenomenology", target: "quantum-physics" }
];

export const INITIAL_TIMELINE: TimelineBlock[] = [
  {
    id: "tb-1",
    title: "Quantum Superposition Deep Dive",
    duration: "45 min",
    startTime: "09:00",
    day: "Mon",
    category: "STEM",
    status: "Completed",
    color: "bg-blue-500/10 border-blue-500 text-blue-400"
  },
  {
    id: "tb-2",
    title: "Socratic AI Voice Reflection",
    duration: "20 min",
    startTime: "10:30",
    day: "Mon",
    category: "STEM",
    status: "Completed",
    color: "bg-emerald-500/10 border-emerald-500 text-emerald-400"
  },
  {
    id: "tb-3",
    title: "Acetylcholine Gating Review",
    duration: "30 min",
    startTime: "14:00",
    day: "Mon",
    category: "Bio-Sciences",
    status: "Upcoming",
    color: "bg-amber-500/10 border-amber-500 text-amber-400"
  },
  {
    id: "tb-4",
    title: "Spaced Repetition Flashcards Deck",
    duration: "15 min",
    startTime: "08:30",
    day: "Tue",
    category: "Daily Ritual",
    status: "Upcoming",
    color: "bg-purple-500/10 border-purple-500 text-purple-400"
  },
  {
    id: "tb-5",
    title: "Probability Matrix Exercises",
    duration: "60 min",
    startTime: "13:00",
    day: "Wed",
    category: "Mathematics",
    status: "Upcoming",
    color: "bg-pink-500/10 border-pink-500 text-pink-400"
  },
  {
    id: "tb-6",
    title: "Group Node Alignment Session",
    duration: "45 min",
    startTime: "16:00",
    day: "Thu",
    category: "Collaborative",
    status: "Upcoming",
    color: "bg-cyan-500/10 border-cyan-500 text-cyan-400"
  }
];

export const INITIAL_GAPS: CognitiveGap[] = [
  {
    id: "g-1",
    concept: "Heisenberg Uncertainty Principle",
    strength: 34,
    criticality: "High",
    materials: "Review particles probability vectors & Wave mechanics"
  },
  {
    id: "g-2",
    concept: "Dopamine baselines in structural neuroplasticity",
    strength: 58,
    criticality: "Medium",
    materials: "Listen to Huberman-adapted basal forebrain lectures"
  },
  {
    id: "g-3",
    concept: "Phenomenology basis of Quantum Mechanics",
    strength: 22,
    criticality: "High",
    materials: "Read Socratic dialogues & EPR Paradox historical paper"
  }
];

export const INITIAL_GROUPS: StudyGroup[] = [
  {
    id: "g-stats",
    name: "Advanced Statistics & Probability",
    membersCount: 412,
    activeCards: 1104,
    description: "Unraveling advanced statistical densities, continuous distribution functions, and Bayesian neural models.",
    category: "Math",
    achievement: "Golden Brain Rank x2"
  },
  {
    id: "g-quantum",
    name: "Quantum Explorers Squad",
    membersCount: 289,
    activeCards: 843,
    description: "Tackling quantum computing, Shor's algorithm, spin mechanics, and Hilbert spaces together.",
    category: "STEM",
    achievement: "Socratic Champion"
  },
  {
    id: "g-bio",
    name: "Cognitive Bio-mapping",
    membersCount: 154,
    activeCards: 421,
    description: "Uncovering neural adaptations, sleep schedules, myelination pacing, and biochemical focus boosters.",
    category: "Bio-Sciences",
    achievement: "Focus Legend"
  }
];

export const LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: "Pranav M.", xp: 4890, streak: 31, avatarColor: "bg-amber-500" },
  { rank: 2, name: "Alex (You)", xp: 2450, streak: 12, avatarColor: "bg-indigo-500" },
  { rank: 3, name: "Esther K.", xp: 2320, streak: 24, avatarColor: "bg-emerald-500" },
  { rank: 4, name: "Dmitry S.", xp: 1980, streak: 8, avatarColor: "bg-rose-500" },
  { rank: 5, name: "Chloe T.", xp: 1750, streak: 15, avatarColor: "bg-purple-500" }
];
