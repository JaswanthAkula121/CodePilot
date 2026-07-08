import { Roadmap } from "../types";

export const roadmaps: Roadmap[] = [
  {
    id: "amazon",
    company: "Amazon",
    progress: 62,
    totalTopics: 8,
    completedTopics: 5,
    topics: [
      { name: "Arrays", completed: true },
      { name: "Strings", completed: true },
      { name: "Hashing", completed: true },
      { name: "Trees", completed: true },
      { name: "Binary Search", completed: true },
      { name: "Graphs", completed: false },
      { name: "Dynamic Programming", completed: false },
      { name: "Trie", completed: false }
    ]
  },
  {
    id: "google",
    company: "Google",
    progress: 40,
    totalTopics: 10,
    completedTopics: 4,
    topics: [
      { name: "Arrays", completed: true },
      { name: "Graphs", completed: true },
      { name: "Trees", completed: true },
      { name: "Binary Search", completed: true },
      { name: "DP", completed: false },
      { name: "Trie", completed: false },
      { name: "Greedy", completed: false },
      { name: "Backtracking", completed: false },
      { name: "Bit Manipulation", completed: false },
      { name: "Segment Tree", completed: false }
    ]
  },
  {
    id: "microsoft",
    company: "Microsoft",
    progress: 80,
    totalTopics: 10,
    completedTopics: 8,
    topics: [
      { name: "Arrays", completed: true },
      { name: "Strings", completed: true },
      { name: "Trees", completed: true },
      { name: "Linked List", completed: true },
      { name: "Graphs", completed: true },
      { name: "Greedy", completed: true },
      { name: "Heap", completed: true },
      { name: "DP", completed:true },
      { name: "Trie", completed:false },
      { name: "Math", completed:false }
    ]
  }
];