export interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  status: "Solved" | "Attempted" | "Todo";
}

export interface Roadmap {
  id: number;
  title: string;
  progress: number;
  problems: number;
  completed: number;
}

export interface DashboardStat {
  title: string;
  value: string;
  description: string;
}