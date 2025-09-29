/*
  Warnings:

  - You are about to drop the column `bankAccountId` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "bankAccountId",
ADD COLUMN     "cardErip" TEXT,
ADD COLUMN     "cardNumber" TEXT;
