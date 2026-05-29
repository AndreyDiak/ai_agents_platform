import { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";

export async function getAgents(options?: Prisma.AgentFindManyArgs) {
	return prisma.agent.findMany(options);
}