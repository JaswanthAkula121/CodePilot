export interface Roadmap {
  id: string;
  company: string;
  progress: number;
  totalTopics: number;
  completedTopics: number;
  topics: {
    name: string;
    completed: boolean;
  }[];
}