import prisma from "../config/prisma";

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 10;

export interface SearchResultProblem {
  id: string;
  title: string;
  difficulty: string;
  status: string;
}

export interface SearchResultNote {
  id: string;
  title: string;
  preview: string;
}

export interface SearchResultGoal {
  id: string;
  title: string;
  completed: boolean;
}

export interface SearchResultRoadmap {
  id: string;
  title: string;
  progress: number;
}

export interface GlobalSearchResponse {
  problems: SearchResultProblem[];
  notes: SearchResultNote[];
  goals: SearchResultGoal[];
  roadmaps: SearchResultRoadmap[];
}

export async function globalSearch(
  userId: string,
  query: string,
  limit?: number
): Promise<GlobalSearchResponse> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return {
      problems: [],
      notes: [],
      goals: [],
      roadmaps: [],
    };
  }

  const take = Math.min(Math.max(limit ?? DEFAULT_LIMIT, 1), MAX_LIMIT);

  const [problems, notes, goals, roadmaps] = await Promise.all([
    prisma.problem.findMany({
      where: {
        userId,
        OR: [
          {
            title: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
          {
            platform: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
          {
            difficulty: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
          {
            notes: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
        ],
      },
      select: {
        id: true,
        title: true,
        difficulty: true,
        status: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take,
    }),
    prisma.note.findMany({
      where: {
        userId,
        OR: [
          {
            title: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
          {
            content: {
              contains: trimmedQuery,
              mode: "insensitive",
            },
          },
          {
            tags: {
              has: trimmedQuery,
            },
          },
        ],
      },
      select: {
        id: true,
        title: true,
        content: true,
        tags: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take,
    }),
    prisma.goal.findMany({
      where: {
        userId,
        title: {
          contains: trimmedQuery,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        title: true,
        completed: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take,
    }),
    prisma.roadmap.findMany({
      where: {
        userId,
        title: {
          contains: trimmedQuery,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        title: true,
        progress: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
      take,
    }),
  ]);

  return {
    problems,
    notes: notes.map((note) => ({
      id: note.id,
      title: note.title,
      preview:
        note.tags.length > 0
          ? note.tags.join(", ")
          : note.content.slice(0, 60),
    })),
    goals,
    roadmaps,
  };
}
