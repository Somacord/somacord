BEGIN;
-- Core loop: venues, activities, join requests.

CREATE TABLE "venues" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "neighborhood" TEXT,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "release" TEXT NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "venues_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "activities" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "venue_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "note" TEXT,
    "starts_at" TIMESTAMP(3) NOT NULL,
    "ends_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "activities_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "join_requests" (
    "id" TEXT NOT NULL,
    "activity_id" TEXT NOT NULL,
    "requester_id" TEXT NOT NULL,
    "note" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "join_requests_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "venues_name_idx" ON "venues"("name");
CREATE INDEX "activities_ends_at_idx" ON "activities"("ends_at");
CREATE INDEX "activities_user_id_idx" ON "activities"("user_id");
CREATE UNIQUE INDEX "join_requests_activity_id_requester_id_key" ON "join_requests"("activity_id", "requester_id");
CREATE INDEX "join_requests_requester_id_idx" ON "join_requests"("requester_id");

ALTER TABLE "activities" ADD CONSTRAINT "activities_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "activities" ADD CONSTRAINT "activities_venue_id_fkey" FOREIGN KEY ("venue_id") REFERENCES "venues"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_activity_id_fkey" FOREIGN KEY ("activity_id") REFERENCES "activities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_requester_id_fkey" FOREIGN KEY ("requester_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "join_requests" ADD CONSTRAINT "join_requests_status_valid" CHECK ("status" IN ('pending', 'approved', 'declined'));
-- 1-on-1: at most one approved person per activity.
CREATE UNIQUE INDEX "join_requests_one_approved" ON "join_requests"("activity_id") WHERE "status" = 'approved';

ALTER TABLE "venues" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "activities" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "join_requests" ENABLE ROW LEVEL SECURITY;

COMMIT;
