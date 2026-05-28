export type ScreenType =
  | "landing"
  | "dashboard"
  | "topic-deep-dive"
  | "quiz"
  | "study-plan"
  | "analytics"
  | "knowledge-graph"
  | "communities"
  | "live-voice"
  | "ai-labs";

export interface SubConcept {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  analogies: string[];
}

export interface Topic {
  id: string;
  title: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  estimatedTime: string;
  toc: string[];
  introduction: string;
  subConcepts: SubConcept[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  intervalDays: number;
  easeFactor: number;
  dueDate: string;
}

export interface LearningTrack {
  id: string;
  title: string;
  progress: number;
  totalTopics: number;
  mastered: number;
  color: string;
  category: string;
}

export interface GraphNode {
  id: string;
  label: string;
  category: string;
  mastery: number; // 0 to 100
  size: number;
  x: number;
  y: number;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface TimelineBlock {
  id: string;
  title: string;
  duration: string;
  startTime: string;
  day: string; // e.g. "Mon", "Tue"
  category: string;
  status: "Completed" | "Upcoming" | "In-Progress";
  color: string;
}

export interface CognitiveGap {
  id: string;
  concept: string;
  strength: number; // 0 to 100
  criticality: "High" | "Medium" | "Low";
  materials: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  membersCount: number;
  activeCards: number;
  description: string;
  category: string;
  achievement: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  xp: number;
  streak: number;
  avatarColor: string;
}

export interface VoiceMessage {
  id: string;
  sender: "user" | "tutor";
  text: string;
  timestamp: string;
}

export type TutorPersonality = "Socratic" | "Encouraging" | "Direct";
