import prisma from "../config/prisma";

export async function getDashboard(userId: string) {
  const problems = await prisma.problem.findMany({
    where: { userId },
  });

  return {
    solved: problems.filter(p => p.status.toLowerCase() === "solved").length,
    total: problems.length,
    easy: problems.filter(p => p.difficulty.toLowerCase() === "easy").length,
    medium: problems.filter(p => p.difficulty.toLowerCase() === "medium").length,
    hard: problems.filter(p => p.difficulty.toLowerCase() === "hard").length,
  };
}