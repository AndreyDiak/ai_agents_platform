import { AgentRole } from "@prisma/client";

/** Человекочитаемые названия ролей для UI */
export const AGENT_ROLE_LABELS: Record<AgentRole, string> = {
  [AgentRole.PSYCHOLOGIST]: "Психолог",
  [AgentRole.SCHOOL_TEACHER]: "Школьный учитель",
  [AgentRole.RELATIONSHIP_FRIEND]: "Друг по отношениям",
  [AgentRole.ENGLISH_TEACHER]: "Учитель английского языка",
};

export function getAgentRoleLabel(role: AgentRole): string {
  return AGENT_ROLE_LABELS[role];
}
