-- Florence held at 300 live tours (2026-12-06): the 2 least-reviewed go to draft. Nothing deleted.
-- Restore: UPDATE "tours" SET "status"='approved', "rejection_reason"=NULL WHERE "rejection_reason"='florence-trim-2026-12-06';
UPDATE "tours" SET "status"='draft', "rejection_reason"='florence-trim-2026-12-06', "updated_at"=NOW()
WHERE "status"='approved' AND lower("city")='florence' AND "slug" IN (
'tuscan-wine-and-cheese-tasting-in-a-renaissance-cellar-by-the-cathedral',
'fresh-pasta-and-espresso-gelato-dessert-workshop-with-italian-wines'
);
