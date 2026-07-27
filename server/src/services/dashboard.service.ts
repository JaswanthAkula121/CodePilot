import prisma from "../config/prisma";

export async function getDashboard(userId: string) {
  const problems = await prisma.problem.findMany({
    where: { userId },
  });

  return {
    solved: problems.filter((p) => p.status === "Solved")
      .length,
    total: problems.length,
    easy: problems.filter((p) => p.difficulty === "Easy")
      .length,
    medium: problems.filter((p) => p.difficulty === "Medium")
      .length,
    hard: problems.filter((p) => p.difficulty === "Hard")
      .length,
  };
}