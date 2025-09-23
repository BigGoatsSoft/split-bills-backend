/*
  Warnings:

  - You are about to drop the column `userid` on the `Debtor` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Debtor" DROP CONSTRAINT "Debtor_userid_fkey";

-- AlterTable
ALTER TABLE "public"."Debtor" DROP COLUMN "userid",
ADD COLUMN     "userId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Debtor" ADD CONSTRAINT "Debtor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
