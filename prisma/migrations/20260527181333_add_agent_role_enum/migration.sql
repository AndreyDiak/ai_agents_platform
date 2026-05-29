/*
  Warnings:

  - Changed the type of `role` on the `agents` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "AgentRole" AS ENUM ('PSYCHOLOGIST', 'SCHOOL_TEACHER', 'RELATIONSHIP_FRIEND', 'ENGLISH_TEACHER');

-- AlterTable
ALTER TABLE "agents" DROP COLUMN "role",
ADD COLUMN     "role" "AgentRole" NOT NULL;
