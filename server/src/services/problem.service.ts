import prisma from "../config/prisma";

export interface CreateProblemInput {
  title: string;
  platform: string;
  difficulty: string;
  status: string;
  tags: string[];
  notes?: string;
}

export async function createProblem(
  userId: string,
  data: CreateProblemInput
) {
  return prisma.problem.create({
    data: {
      ...data,
      userId,
    },
  });
}

export async function getProblems(userId: string) {
  return prisma.problem.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getProblemById(
  id: string,
  userId: string
) {
  return prisma.problem.findFirst({
    where: {
      id,
      userId,
    },
  });
}

export async function updateProblem(
  id: string,
  userId: string,
  data: Pick<CreateProblemInput, "status">
) {
  return prisma.problem.updateMany({
    where: {
      id,
      userId,
    },
    data,
  });
}

export async function deleteProblem(
  id: string,
  userId: string
) {
  return prisma.problem.deleteMany({
    where: {
      id,
      userId,
    },
  });
}