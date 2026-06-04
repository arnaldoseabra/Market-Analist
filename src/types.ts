export type UserRole = "admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department?: string;
}

export interface MarketPublication {
  id: string;
  title: string;
  category: string;
  views: number;
  comments: number;
  likes: number;
  author: string;
  date: string;
  contentTopic: string;
}

export interface FollowerLead {
  id: string;
  name: string;
  username: string;
  avatar: string;
  pubTitle: string;
  commentText: string;
  timestamp: string;
  status: "novo" | "contatado" | "interessado";
  email: string;
  phone?: string;
}

export interface MarketNews {
  id: string;
  title: string;
  source: string;
  sentiment: "positivo" | "neutro" | "negativo";
  impact: "alto" | "medio" | "baixo";
  time: string;
  summary: string;
}

export interface ScriptGenerationResult {
  script: string;
  source: "gemini" | "fallback";
}
