-- Offline until the operator confirms whether guests drive or ride with a driver (2026-12-08).
-- To restore: UPDATE "tours" SET "status"='approved', "rejection_reason"=NULL WHERE "rejection_reason"='confirm-driver-2026-12-08';
UPDATE "tours" SET "status"='draft', "rejection_reason"='confirm-driver-2026-12-08', "updated_at"=NOW()
WHERE "status"='approved' AND "slug"='rome-scooter-tour-with-photo-stops-and-central-pickup';
