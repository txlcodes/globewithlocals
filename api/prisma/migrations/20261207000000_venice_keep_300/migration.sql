-- Venice held at 300 live tours (2026-12-07). Nothing is deleted.
-- To restore: UPDATE "tours" SET "status"='approved', "rejection_reason"=NULL WHERE "rejection_reason"='venice-trim-2026-12-07';
UPDATE "tours" SET "status"='draft', "rejection_reason"='venice-trim-2026-12-07', "updated_at"=NOW()
WHERE "status"='approved' AND lower("city")='venice' AND "slug" IN (
'lake-garda-day-trip-to-venice-coach-and-boat',
'five-wines-contemporary-art-private-tasting-artist-space',
'backstreet-stroll-from-san-zaccaria-to-the-rialto-district',
'calm-stroll-through-the-lanes-with-a-resident-guide',
'ca-rezzonico-bovolo-staircase-rialto-walking-tour',
'chasing-emily-and-mindy-venice-screen-locations-on-foot',
'dorsoduro-to-rialto-a-guided-stroll-past-the-frari-church',
'ghetto-to-piazza-san-marco-walk-through-venetian-history',
'hidden-corners-and-gelato-venice-walk-in-a-small-group',
'dorsoduro-backstreets-film-sets-squero-and-salute-views',
'carnival-through-a-lens-a-24-frame-photo-walk',
'eastern-venice-on-foot-vivaldi-the-arsenal-and-quiet-churches',
'hidden-courtyards-and-private-gardens-of-venice-on-foot',
'gondola-gallery-walk-and-shared-canal-ride',
'haunted-venice-ghost-stories-and-shadowy-corners'
);
