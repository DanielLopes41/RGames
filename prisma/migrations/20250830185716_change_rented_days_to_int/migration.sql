/*
  Warnings:

  - The `rentalDurationMonths` column on the `Listing` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `rentedDays` on the `Rent` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "public"."Listing" DROP COLUMN "rentalDurationMonths",
ADD COLUMN     "rentalDurationMonths" INTEGER;

-- AlterTable
ALTER TABLE "public"."Rent" DROP COLUMN "rentedDays",
ADD COLUMN     "rentedDays" INTEGER NOT NULL;
