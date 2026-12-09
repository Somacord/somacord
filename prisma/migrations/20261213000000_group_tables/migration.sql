BEGIN;
ALTER TABLE "activities" ADD COLUMN "capacity" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "activities" ADD CONSTRAINT "activities_capacity_valid" CHECK ("capacity" IN (1, 3));

ALTER TABLE "messages" ADD COLUMN "activity_id" TEXT;
UPDATE "messages" m SET "activity_id" = jr."activity_id" FROM "join_requests" jr WHERE jr."id" = m."request_id";
ALTER TABLE "messages" ALTER COLUMN "activity_id" SET NOT NULL;
ALTER TABLE "messages" ALTER COLUMN "request_id" DROP NOT NULL;
ALTER TABLE "messages" ADD CONSTRAINT "messages_activity_id_fkey" FOREIGN KEY ("activity_id") REFERENCES "activities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
CREATE INDEX "messages_activity_id_created_at_idx" ON "messages"("activity_id", "created_at");

-- Open tables take several approved guests; the app enforces the limit.
DROP INDEX "join_requests_one_approved";
COMMIT;
