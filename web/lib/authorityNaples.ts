// Naples authority pages: "best tours" rankings plus information guides. Same model as Rome, Florence,
// Venice and Milan: practical, checkable information paired with a live list of our own tours matching `terms`.
// No prices, ratings, review counts, opening hours or fee amounts are hardcoded here: those come from the
// API or from the official sources named in the text. The tours API reads at most 12 terms per page.

import type { AuthorityPage } from './authority';

const N = { country: 'italy', city: 'naples' };
const G = { ...N, guide: true };

const REVIEWS_FAQ = { q: 'Are the reviews on these tours from GlobeWithLocals customers?', a: 'No. GlobeWithLocals is new. Where a tour shows reviews, they are guest reviews of this same tour from another booking platform, and each page says so. Reviews from guests who book with us are added as they come in.' };
const WA_FAQ = { q: 'Can I talk to someone before booking?', a: 'Yes. Message us on WhatsApp and we will help you choose a tour and a date.' };

export const NAPLES_PAGES: AuthorityPage[] = [
  {
    ...N, slug: 'best-tours-in-naples', title: 'Best Tours in Naples', seoTitle: 'Best Tours in Naples: Top-Reviewed Guided Tours, Day Trips and Food Experiences',
    description: 'How to pick the best tours in Naples: Pompeii and Herculaneum, Mount Vesuvius, the Amalfi Coast, Capri, pizza and street food, and the underground city.',
    intro: [
      'Naples is loud, crowded and generous. Its historic centre is one of the oldest in Europe, its food has shaped the way the world eats, and three of Italy’s most famous day trips start from its doorstep: Pompeii, Mount Vesuvius and the Amalfi Coast.',
      'This page ranks the tours on GlobeWithLocals by how many travellers have reviewed them on another booking platform, then explains how to choose between them. Every tour below is run by a local operator who confirms your date before you pay in full.',
    ],
    sections: [
      { h: 'What to book first in Naples', p: ['Decide how many of the big day trips you want, because they shape your days. Pompeii and Vesuvius are often combined, the Amalfi Coast takes a full day, and Capri needs a ferry crossing and good sea conditions. Then fill the remaining time with the city itself: the old centre, the underground, the museums and above all the food.'] },
      { h: 'Guided tour, ticket only, or private', p: ['A guided visit gives you an expert and a fixed start time, which matters at a large site like Pompeii. A ticket-only option suits travellers who prefer their own pace. Small-group and private formats cost more per person but let the guide adapt the route.'] },
      { h: 'How many days in Naples', p: ['Two days covers the historic centre, the archaeological museum and one big day trip. Three days adds a second excursion, for example Pompeii one day and the Amalfi Coast or Capri the next. With four or more, add Herculaneum, Ischia or a wine day on the slopes of Vesuvius.'] },
      { h: 'Honest pros and cons', p: ['Pros: extraordinary history, some of the most famous pizza in the world, and an unmatched choice of day trips from a single base. Cons: the city is chaotic, some streets feel rough, and in summer the heat and the crowds at Pompeii and on the coast are real. Suits curious travellers, food lovers and anyone who wants Pompeii and the coast without changing hotels. Less suited to travellers who want a calm, polished city.'] },
    ],
    choose: ['Check the duration against your day, not just the highlights list.', 'Look at what the entry ticket includes and what is extra.', 'Prefer a stated meeting point and group size.', 'Message us if you want help matching a tour to your dates.'],
    faqs: [
      { q: 'What are the best tours in Naples?', a: 'Guided visits to Pompeii, hikes up Mount Vesuvius, day trips along the Amalfi Coast, boat days to Capri and pizza and street food walks in the old centre are among the most reviewed. The list on this page is ordered by review count.' },
      { q: 'Should I book Naples tours in advance?', a: 'Yes in high season for the big day trips such as Pompeii, the Amalfi Coast and Capri. City walks and food experiences are usually more flexible.' },
      REVIEWS_FAQ, WA_FAQ,
    ],
    terms: [], related: ['top-rated-tours-in-naples', 'best-pompeii-tours-naples', 'best-amalfi-coast-day-trips-from-naples', 'best-pizza-and-food-tours-naples', 'naples-3-day-itinerary', 'best-time-to-visit-naples'],
  },
  {
    ...N, topRated: true, slug: 'top-rated-tours-in-naples', title: 'Top-Rated Tours in Naples',
    seoTitle: 'Top-Rated Tours in Naples: Highest-Rated Guided Tours and Day Trips',
    description: 'The highest-rated tours in Naples, ranked by traveller rating with a minimum review count: archaeology, food, coast and boat days, with live prices.',
    intro: [
      'These are the best-rated tours in Naples that we offer, ranked by traveller rating. To keep the list meaningful, a tour needs a minimum number of reviews to appear, and transfers and shuttles are left out because they are rated on a different basis.',
      'The ratings come from travellers who took the same tour through another booking platform. GlobeWithLocals is new, so these are not reviews of bookings made with us, and each card says so. Prices are per person and update live.',
    ],
    sections: [
      { h: 'How we rank these tours', p: ['We sort by average rating first and by the number of reviews second, and we require a minimum number of reviews so that a handful of five-star ratings cannot push a tour to the top.'] },
      { h: 'What the ratings do and do not tell you', p: ['A high rating means most travellers were happy with the guide, the timing and the organisation. It does not tell you whether the tour suits you. A pizza class and a full day on the Amalfi Coast can both rate highly and be completely different days. Read the tour page for the duration, the meeting point and what is included.'] },
      { h: 'If you only book two things in Naples', p: ['Visit Pompeii or Herculaneum with a guide who can explain what you are looking at, and eat well in the old centre with someone who knows where to go. If either does not appear in the ranking above, each has its own page with every option.'] },
    ],
    choose: ['Look at the number of reviews as well as the rating.', 'Match the tour to the kind of day you want, not only to the score.', 'Check what the price includes and the group size.', 'Message us on WhatsApp if you want help choosing a date.'],
    faqs: [
      { q: 'What are the best-rated tours in Naples?', a: 'The page above ranks them by rating with a minimum number of reviews. Small-group archaeology visits, food walks and boat days tend to rate very highly.' },
      REVIEWS_FAQ,
      { q: 'Are the prices on this page up to date?', a: 'Yes. Prices are per person and are read live from each tour page.' },
    ],
    terms: [], related: ['best-tours-in-naples', 'best-pompeii-tours-naples', 'best-pizza-and-food-tours-naples', 'best-amalfi-coast-day-trips-from-naples', 'naples-3-day-itinerary'],
  },
  {
    ...N, slug: 'best-pompeii-tours-naples', title: 'Best Pompeii Tours from Naples', seoTitle: 'Best Pompeii Tours from Naples: Guided Visits, Skip-the-Line Entry and Combined Days',
    description: 'Pompeii tours from Naples: guided visits with entry, combined days with Vesuvius, Herculaneum or the Amalfi Coast, and what to check before booking.',
    intro: [
      'Pompeii is a Roman town frozen by the eruption of Mount Vesuvius in 79 AD. Walking its paved streets, past shops, houses and painted walls, is the most direct way to see how ordinary Romans lived.',
      'The site is large and has little shade, so a guide makes a big difference. Tours below leave from Naples or meet at the site, and many combine Pompeii with another stop.',
    ],
    sections: [
      { h: 'Guided visit or ticket only', p: ['With a guide, the ruins make sense: you learn which building was a bakery, a bath or a theatre and why the frescoes survived. A ticket-only visit is cheaper and flexible, but without context much of the site looks like stone walls.'] },
      { h: 'Combined days', p: ['Pompeii is often paired with Mount Vesuvius, with Herculaneum, with a winery lunch on the volcano’s slopes or with the Amalfi Coast. Combined days save planning but give each stop less time. Check how many hours you actually spend inside Pompeii.'] },
      { h: 'Transport from Naples', p: ['Tours with transport pick you up in Naples or at a central meeting point and drive you to the site. You can also go by the local Circumvesuviana train and join a tour that meets at the gate.'] },
      { h: 'Honest pros and cons', p: ['Pros: one of the great archaeological sites in the world, close to Naples, and easy to combine with other stops. Cons: it is big, hot and busy in summer, with little shade. Suits history lovers and families with older children. Less suited to travellers who dislike walking long distances on uneven stone.'] },
    ],
    choose: ['Check that entry is included in the price.', 'Look at how long you have inside the site.', 'Prefer a small group or a guide who is licensed for the site.', 'Bring water, a hat and comfortable shoes.'],
    faqs: [
      { q: 'How long does a Pompeii tour take?', a: 'A guided visit to the site itself usually takes two to three hours. Half-day trips from Naples add transport, and combined days last longer.' },
      { q: 'Is it better to visit Pompeii with a guide?', a: 'For most visitors, yes. A guide explains what you are seeing and saves you from wandering without a plan.' },
      REVIEWS_FAQ, WA_FAQ,
    ],
    terms: ['pompeii', 'pompei'], related: ['how-to-visit-pompeii', 'pompeii-or-herculaneum', 'best-vesuvius-tours-naples', 'best-herculaneum-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-herculaneum-tours-naples', title: 'Best Herculaneum Tours from Naples', seoTitle: 'Best Herculaneum Tours from Naples: Guided Visits to the Roman Town Beside Vesuvius',
    description: 'Herculaneum tours from Naples: guided visits to the smaller, well-preserved Roman town, combined days with Pompeii or Vesuvius, and how to choose.',
    intro: [
      'Herculaneum, today called Ercolano, was buried by the same eruption as Pompeii but in a different way. Deep volcanic material preserved upper floors, wooden beams, mosaics and even furniture in places.',
      'The site is smaller and easier to cover in a morning, and it is closer to Naples. Tours below are guided visits or combine it with other stops.',
    ],
    sections: [
      { h: 'Why visit Herculaneum', p: ['It is compact, so you see a whole town district without the long walking of Pompeii. The houses are richly decorated and often feel more personal, and crowds tend to be smaller.'] },
      { h: 'Guided tour or on your own', p: ['A guide helps you read the houses, the baths and the boathouses along the old shoreline. On your own you can cover the site quickly, but explanations are limited to signs.'] },
      { h: 'Combined with other stops', p: ['Many tours pair Herculaneum with Pompeii in a single day, or with Mount Vesuvius. Check how long you spend at each stop.'] },
      { h: 'Honest pros and cons', p: ['Pros: well preserved, small and manageable, and close to Naples. Cons: there is less to see in total than at Pompeii, and some houses open only on certain days. Suits travellers with limited time and anyone who dislikes crowds. Less suited to those who want the full scale of a Roman city.'] },
    ],
    choose: ['Check that entry is included.', 'Look at the time spent on site.', 'Choose a guide-led tour if you want the stories behind the houses.', 'Wear comfortable shoes for uneven paving.'],
    faqs: [
      { q: 'How long do you need at Herculaneum?', a: 'Two to three hours is enough for most visitors on a guided visit.' },
      { q: 'Can I visit Herculaneum and Pompeii on the same day?', a: 'Yes. Several tours combine them. It makes for a full day, so choose one that allows enough time at each.' },
      REVIEWS_FAQ,
    ],
    terms: ['herculaneum', 'ercolano'], related: ['pompeii-or-herculaneum', 'best-pompeii-tours-naples', 'best-vesuvius-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-vesuvius-tours-naples', title: 'Best Mount Vesuvius Tours from Naples', seoTitle: 'Best Mount Vesuvius Tours from Naples: Crater Hikes, Wine Visits and Combined Days',
    description: 'Mount Vesuvius tours from Naples: crater walks, combined days with Pompeii, winery visits on the volcano’s slopes, and what to check before booking.',
    intro: [
      'Mount Vesuvius dominates the Bay of Naples and is the only active volcano on mainland Europe. Tours take you up to the crater rim, where you can look into the cone and across the whole bay.',
      'Most tours combine the volcano with Pompeii, a winery lunch or both. The walk at the top is short but steep, so check the details.',
    ],
    sections: [
      { h: 'What the visit involves', p: ['Transport takes you up to a car park high on the slope. From there a path leads on foot to the crater rim. The walk is uphill on loose volcanic ground, so wear closed shoes.'] },
      { h: 'Weather matters', p: ['The summit can be cloudy or windy even when Naples is sunny. A clear day gives a view across the bay to Capri. Check the forecast and ask about the operator’s policy if conditions are poor.'] },
      { h: 'Wine on the slopes', p: ['The volcanic soil is known for Lacryma Christi wines. Several tours pair the crater with a winery visit, tasting and lunch, which makes a relaxed combination.'] },
      { h: 'Honest pros and cons', p: ['Pros: a memorable landscape, easy to reach from Naples, and good value when combined with other stops. Cons: the path is steep, and cloud can hide the view. Suits most fit travellers and families with older children. Less suited to anyone with mobility or breathing problems.'] },
    ],
    choose: ['Check whether the crater entry ticket is included.', 'Look at how much walking is involved.', 'Combine with Pompeii or a winery if you want a full day.', 'Bring a jacket, as it is cooler at the top.'],
    faqs: [
      { q: 'Can you climb Mount Vesuvius?', a: 'Yes. Transport takes you most of the way up, and the final stretch to the crater rim is on foot. Access rules can change, so check the tour page.' },
      { q: 'Is Vesuvius dangerous?', a: 'It is monitored closely, and access is managed by the national park authority. Tours follow current rules.' },
      REVIEWS_FAQ,
    ],
    terms: ['vesuvius', 'vesuvio', 'lacryma', 'volcano'], related: ['best-pompeii-tours-naples', 'best-wine-tours-naples', 'best-day-trips-from-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-amalfi-coast-day-trips-from-naples', title: 'Best Amalfi Coast Day Trips from Naples', seoTitle: 'Best Amalfi Coast Day Trips from Naples: Positano, Amalfi and Ravello',
    description: 'Amalfi Coast day trips from Naples: Positano, Amalfi and Ravello by minibus or coach, with boat options, and how to choose between them.',
    intro: [
      'The Amalfi Coast is a long, winding stretch of cliffs, lemon terraces and pastel villages south of Naples. Positano, Amalfi and Ravello are the names most travellers want.',
      'The coast road is narrow and often slow, so many travellers prefer a guided day with a driver. Tours below leave from Naples or Sorrento.',
    ],
    sections: [
      { h: 'What a day trip looks like', p: ['Most tours drive along the coast road, stop at viewpoints and give free time in two or three towns. Some add a boat leg, and some include a lemon or limoncello stop. Check how much time you get in each town.'] },
      { h: 'Minibus, coach or boat', p: ['A minibus is more flexible and can stop in smaller places. A coach is cheaper but slower on narrow roads. A boat gives the best view of the cliffs but depends on the sea and the season.'] },
      { h: 'Starting from Naples', p: ['The drive from Naples takes a good part of the morning each way. If you want more time on the coast, consider a tour that starts in Sorrento or stay a night there.'] },
      { h: 'Honest pros and cons', p: ['Pros: some of the most beautiful scenery in Italy and a stress-free way to see it. Cons: traffic in summer, short stops in each town and a long day. Suits first-time visitors who want an overview. Less suited to anyone prone to car sickness on winding roads.'] },
    ],
    choose: ['Count the hours of free time in each town.', 'Check the pickup point and return time.', 'Ask whether lunch or a boat leg is included.', 'Bring a light layer and sun protection.'],
    faqs: [
      { q: 'Can I do the Amalfi Coast in a day from Naples?', a: 'Yes, many tours do, though it is a long day with a lot of driving. A stay in Sorrento or Positano gives you more time.' },
      { q: 'Which towns are included?', a: 'Most tours include Positano and Amalfi, and some add Ravello or Sorrento. Check the tour page for the exact list.' },
      REVIEWS_FAQ,
    ],
    terms: ['amalfi', 'ravello', 'coast'], related: ['best-sorrento-and-positano-tours-naples', 'best-capri-day-trips-from-naples', 'best-day-trips-from-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-sorrento-and-positano-tours-naples', title: 'Best Sorrento and Positano Tours from Naples', seoTitle: 'Best Sorrento and Positano Tours from Naples: Coast Drives and Combined Days',
    description: 'Sorrento and Positano tours from Naples: combined coast days, stops at both towns, and how they differ from a full Amalfi Coast tour.',
    intro: [
      'Sorrento is a lively town on a cliff above the bay, and Positano is the most photographed village on the coast. Many tours combine them with a drive along the shore.',
      'This page lists tours that feature either town, from short coast stops to full days.',
    ],
    sections: [
      { h: 'Sorrento in brief', p: ['Sorrento has a pedestrian old centre, lemon groves and a harbour for boats to Capri. It is also a good base for the coast.'] },
      { h: 'Positano in brief', p: ['Positano climbs a steep hillside to the sea, with stairs, boutiques and a pebble beach. Most visitors come for the view and a walk.'] },
      { h: 'Which tour suits you', p: ['A short coast tour gives you an overview. A full Amalfi Coast day adds Amalfi and Ravello. If you have time, choose one town and stay longer rather than rushing through several.'] },
      { h: 'Honest pros and cons', p: ['Pros: beautiful scenery and relaxed towns. Cons: steps, crowds in summer and high prices in restaurants. Suits couples and first-time visitors. Less suited to travellers with limited mobility.'] },
    ],
    choose: ['Compare the list of towns with your wishlist.', 'Check the time you get in each.', 'Ask whether transport from Naples is included.', 'Wear shoes you can walk on steps in.'],
    faqs: [
      { q: 'Can I visit Sorrento and Positano in one day?', a: 'Yes. Several tours combine them, but time in each is limited.' },
      { q: 'Is Sorrento worth visiting?', a: 'Yes, especially as a base or a lunch stop on the way along the coast.' },
      REVIEWS_FAQ,
    ],
    terms: ['sorrento', 'positano'], related: ['best-amalfi-coast-day-trips-from-naples', 'best-capri-day-trips-from-naples', 'best-day-trips-from-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-capri-day-trips-from-naples', title: 'Best Capri Day Trips from Naples', seoTitle: 'Best Capri Day Trips from Naples: Ferry, Boat Tours and Blue Grotto Options',
    description: 'Capri day trips from Naples: ferry crossings, island boat tours, the Blue Grotto and Anacapri, and what to check before booking.',
    intro: [
      'Capri sits a short crossing from Naples and has been a holiday island since Roman emperors built villas there. Cliffs, sea grottoes, gardens and a lively piazza make it a classic day out.',
      'Tours below range from simple ferry transfers with free time to guided island days and boat trips around the coast.',
    ],
    sections: [
      { h: 'Ferry only or a full tour', p: ['A ferry-only ticket gives you freedom but you plan everything yourself. A guided or boat tour adds the grottoes, a sea view of the coastline and an expert to point out what you pass.'] },
      { h: 'The Blue Grotto', p: ['Visits depend on sea conditions, and the grotto is often closed when waves are high. Tours that include it should say what happens if it is closed. Check the policy.'] },
      { h: 'Capri and Anacapri', p: ['Capri town has the famous piazza, shops and gardens. Anacapri, higher up, is quieter and has the chairlift to the island’s top. Buses and taxis link them.'] },
      { h: 'Honest pros and cons', p: ['Pros: striking scenery, clear water and an easy day from Naples. Cons: crowds, high prices on the island and weather-dependent boats. Suits couples and sea lovers. Less suited to travellers who dislike boats.'] },
    ],
    choose: ['Check whether the ferry is included.', 'Ask what happens if the sea is rough.', 'Look at the time you get on the island.', 'Book early in high season.'],
    faqs: [
      { q: 'How do I get from Naples to Capri?', a: 'By fast ferry or hydrofoil from the port. Tours include the crossing or tell you where to meet.' },
      { q: 'Is a day enough for Capri?', a: 'Yes for a first visit. Most travellers see the town, a viewpoint and the coast in a day.' },
      REVIEWS_FAQ,
    ],
    terms: ['capri', 'blue grotto', 'anacapri'], related: ['best-boat-tours-naples', 'best-amalfi-coast-day-trips-from-naples', 'best-day-trips-from-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-pizza-and-food-tours-naples', title: 'Best Pizza and Food Tours in Naples', seoTitle: 'Best Pizza and Street Food Tours in Naples: Tastings, Classes and Local Markets',
    description: 'Pizza and food tours in Naples: street food walks, pizza tastings, market visits and neighbourhood food crawls, with tips on how to choose.',
    intro: [
      'Naples is the home of pizza, and the city has plenty more to eat: fried pizza, sfogliatelle pastries, fresh mozzarella, seafood and strong coffee. A food tour is one of the best ways to taste it all with someone who knows where to go.',
      'Tours below range from short tastings to full meals with wine.',
    ],
    sections: [
      { h: 'What you will eat', p: ['Expect Neapolitan pizza, street snacks such as fried specialities, pastries and coffee. Many tours include a sit-down stop and some add a market visit.'] },
      { h: 'Walking food tour or class', p: ['A walking tour covers several stops in one neighbourhood. A pizza class lets you make your own with a chef. Choose by whether you prefer tasting or making.'] },
      { h: 'Dietary needs', p: ['Pizza and pasta are central, so options for gluten-free and vegan travellers are more limited. Tell the operator before booking.'] },
      { h: 'Honest pros and cons', p: ['Pros: delicious, good value and a fine way to see the centre. Cons: portions add up quickly, and some tours are fairly crowded. Suits anyone who loves food. Less suited to strict dietary restrictions.'] },
    ],
    choose: ['Check how many stops and tastings are included.', 'Ask about dietary options.', 'Look at the group size.', 'Come hungry.'],
    faqs: [
      { q: 'Where is the best pizza in Naples?', a: 'Opinions differ and the city has many excellent pizzerias. A guided tasting takes you to places locals recommend.' },
      { q: 'Are drinks included on food tours?', a: 'It varies. Check the inclusions on each tour page.' },
      REVIEWS_FAQ, WA_FAQ,
    ],
    terms: ['pizza', 'food', 'street food', 'tasting', 'mozzarella', 'coffee', 'market', 'gelato'], related: ['best-cooking-classes-naples', 'best-wine-tours-naples', 'best-walking-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-cooking-classes-naples', title: 'Best Cooking and Pizza Classes in Naples', seoTitle: 'Best Cooking and Pizza-Making Classes in Naples',
    description: 'Cooking and pizza-making classes in Naples: hands-on lessons with local chefs, home kitchens and farm settings, and how to choose.',
    intro: [
      'A class turns a meal into a skill you take home. In Naples that usually means pizza dough, fresh pasta and a few classic sauces, taught by a local chef or a home cook.',
      'Tours below include classes in the city and in the countryside nearby.',
    ],
    sections: [
      { h: 'What to expect', p: ['You prepare the dishes yourself, then eat what you make, often with wine. Most classes last two to four hours.'] },
      { h: 'Pizza or pasta', p: ['A pizza class focuses on dough, toppings and oven technique. A pasta class covers fresh egg pasta or regional shapes. Some classes combine both.'] },
      { h: 'Home or restaurant setting', p: ['Home kitchens feel personal and small. Restaurant classes are more structured. Both can be excellent.'] },
      { h: 'Honest pros and cons', p: ['Pros: hands-on, social and a good rainy day plan. Cons: you spend a few hours in one place. Suits food lovers and families. Less suited to those who want to see sights.'] },
    ],
    choose: ['Check the menu and duration.', 'Look at group size.', 'Ask about dietary needs.', 'See whether drinks are included.'],
    faqs: [
      { q: 'Do I need cooking experience?', a: 'No. Classes are designed for all levels.' },
      { q: 'Can children join?', a: 'Often yes. Check the tour page for age guidance.' },
      REVIEWS_FAQ,
    ],
    terms: ['class', 'cooking', 'workshop', 'make your own', 'pizza making', 'pasta'], related: ['best-pizza-and-food-tours-naples', 'best-wine-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-wine-tours-naples', title: 'Best Wine Tours and Tastings near Naples', seoTitle: 'Best Wine Tours and Winery Visits near Naples: Vesuvius, Campania and City Tastings',
    description: 'Wine tours near Naples: winery visits on the slopes of Vesuvius, Campanian tastings, lunch pairings and how to choose.',
    intro: [
      'Campania has a long winemaking history, and the volcanic soil gives its wines a distinct character. Tours range from cellar visits on Vesuvius to tasting evenings in the city.',
      'Pick by how much you want to see versus how much you want to taste.',
    ],
    sections: [
      { h: 'Vesuvius wines', p: ['Vineyards on the slopes grow grapes in volcanic soil. Tours visit a cellar, explain the process and pour several wines, often with a meal.'] },
      { h: 'Regional tastings', p: ['City tastings bring wines from across Campania to a table, usually with local snacks.'] },
      { h: 'Combined days', p: ['Some days combine a winery visit with Pompeii or the crater, which makes a full programme.'] },
      { h: 'Honest pros and cons', p: ['Pros: relaxed, delicious, scenic. Cons: transport needed for vineyards, and tastings are sized for sipping. Suits couples and food lovers. Less suited to non-drinkers.'] },
    ],
    choose: ['Check number of wines and food included.', 'Look at transport from Naples.', 'See group size.', 'Plan a designated driver if you self-drive.'],
    faqs: [
      { q: 'Are wine tours worth it near Naples?', a: 'Yes, especially if you combine a cellar with a view of Vesuvius.' },
      { q: 'Is lunch included?', a: 'Often yes. Check the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['wine', 'winery', 'cellar', 'lacryma', 'vineyard'], related: ['best-vesuvius-tours-naples', 'best-pizza-and-food-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-underground-naples-tours', title: 'Best Underground Naples, Catacomb and Fontanelle Tours', seoTitle: 'Best Underground Naples Tours: Ancient Tunnels, Catacombs and the Fontanelle Cemetery',
    description: 'Underground tours in Naples: Greek-Roman tunnels, catacombs, the Fontanelle Cemetery and hidden cisterns, with advice on who they suit.',
    intro: [
      'Beneath Naples runs a second city of tunnels, cisterns and burial chambers cut into soft volcanic rock over thousands of years. Tours take you down to see it.',
      'The visits are cool, narrow in places and full of stories, from Greek quarrying to wartime shelters.',
    ],
    sections: [
      { h: 'What you can visit', p: ['Options include ancient aqueduct tunnels, catacombs with early Christian art and the Fontanelle Cemetery, a vast cave of bones with a unique local tradition.'] },
      { h: 'What to expect', p: ['There are steps, uneven floors and some tight passages. The air is cool all year. A guide explains the history.'] },
      { h: 'Combine with a walk', p: ['Many tours link an underground visit with a walk through the historic centre above it.'] },
      { h: 'Honest pros and cons', p: ['Pros: unusual, atmospheric, a good choice in hot or wet weather. Cons: not suitable for claustrophobia or limited mobility. Suits curious travellers. Less suited to young children.'] },
    ],
    choose: ['Check access and stair counts.', 'Wear sturdy shoes and a light layer.', 'Ask about claustrophobia.', 'Book a time slot in advance.'],
    faqs: [
      { q: 'Is underground Naples suitable for children?', a: 'Often yes for older children. Check the tour page for age and access details.' },
      { q: 'How long is the visit?', a: 'Most underground visits last one to two hours.' },
      REVIEWS_FAQ,
    ],
    terms: ['underground', 'catacomb', 'fontanelle', 'tunnel', 'cemetery', 'cistern', 'sotterranea'], related: ['best-walking-tours-naples', 'best-tours-in-naples', 'naples-3-day-itinerary'],
  },
  {
    ...N, slug: 'best-walking-tours-naples', title: 'Best Walking Tours in Naples', seoTitle: 'Best Walking Tours in Naples: Historic Centre, Spaccanapoli and Hidden Corners',
    description: 'Walking tours in Naples: the historic centre, Spaccanapoli, the Spanish Quarters, sea-front walks and themed routes with local guides.',
    intro: [
      'Naples is best seen on foot. Its old streets are dense with churches, workshops, shrines and street life, and a local guide helps you find your way and read what you see.',
      'Tours below cover the historic centre, famous alleys and several themed routes.',
    ],
    sections: [
      { h: 'Historic centre', p: ['The old town follows the grid of the original Greek city. Spaccanapoli cuts straight through it, lined with churches and cafes.'] },
      { h: 'Themed walks', p: ['Routes focus on street art, football, nativity crafts, history or food. Pick one that matches your interests.'] },
      { h: 'Safety and comfort', p: ['Naples is lively, and a guide helps you move comfortably. Keep valuables close in crowded areas and wear comfortable shoes.'] },
      { h: 'Honest pros and cons', p: ['Pros: local insight and a feel for the city. Cons: noise, traffic and uneven streets. Suits most travellers. Less suited to those who want a quiet stroll.'] },
    ],
    choose: ['Check the route and duration.', 'Look at group size.', 'Wear comfortable shoes.', 'Bring water in summer.'],
    faqs: [
      { q: 'Is Naples safe to walk around?', a: 'Yes with normal city care. Keep bags closed and valuables out of view, especially in crowds.' },
      { q: 'How long are walking tours?', a: 'Most last two to three hours.' },
      REVIEWS_FAQ,
    ],
    terms: ['walk', 'walking', 'old naples', 'spaccanapoli', 'historic centre', 'quarter', 'murals', 'on foot', 'alleys', 'street art'], related: ['best-underground-naples-tours', 'best-pizza-and-food-tours-naples', 'best-tours-in-naples', 'naples-3-day-itinerary'],
  },
  {
    ...N, slug: 'best-boat-tours-naples', title: 'Best Boat Tours from Naples', seoTitle: 'Best Boat Tours from Naples: Bay of Naples, Capri, Ischia and Sunset Cruises',
    description: 'Boat tours from Naples: sunset cruises, bay tours, Capri and Ischia by boat, and what to check about sea conditions and food.',
    intro: [
      'Seeing the Bay of Naples from the water changes your view of Vesuvius, the coast and the islands. Boat tours range from short sunset cruises to full days at sea.',
      'Tours below leave from Naples and nearby harbours.',
    ],
    sections: [
      { h: 'Sunset and short cruises', p: ['A short cruise gives a view of the skyline and Vesuvius with a drink on board, a relaxed end to a day.'] },
      { h: 'Island days', p: ['Longer tours visit Capri, Ischia or Procida, with swim stops in good weather.'] },
      { h: 'Sea conditions', p: ['Trips can change or cancel if the sea is rough. Ask about the policy and any refund or rescheduling.'] },
      { h: 'Honest pros and cons', p: ['Pros: scenery, breeze and swim stops. Cons: weather-dependent and sometimes crowded. Suits couples and families. Less suited to travellers prone to seasickness.'] },
    ],
    choose: ['Check what is included on board.', 'Ask about cancellations for weather.', 'Bring sun protection.', 'Check the swim stops.'],
    faqs: [
      { q: 'Is a boat tour from Naples worth it?', a: 'Yes in good weather. The views of the bay are special.' },
      { q: 'What if the weather is bad?', a: 'Operators usually reschedule or refund. Check the policy on the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['boat', 'cruise', 'sailing', 'catamaran', 'sunset', 'ischia', 'procida', 'yacht'], related: ['best-capri-day-trips-from-naples', 'best-day-trips-from-naples', 'best-tours-in-naples'],
  },
  {
    ...N, slug: 'best-day-trips-from-naples', title: 'Best Day Trips from Naples', seoTitle: 'Best Day Trips from Naples: Pompeii, Amalfi Coast, Capri, Vesuvius and More',
    description: 'The best day trips from Naples: Pompeii and Herculaneum, Mount Vesuvius, the Amalfi Coast, Capri, Ischia and more, and how to choose.',
    intro: [
      'Naples is one of the best bases in Italy for day trips. A volcano, two buried Roman towns, an island and a famous coast are all within reach.',
      'Pick a trip by how long you want to spend travelling and what kind of day you are after.',
    ],
    sections: [
      { h: 'Ancient sites', p: ['Pompeii and Herculaneum are the highlights, both reachable by train or tour. Combine them with Vesuvius for a full day.'] },
      { h: 'Coast and islands', p: ['The Amalfi Coast is a long scenic drive with several stops. Capri and Ischia are reached by ferry and suit sea lovers.'] },
      { h: 'Food and wine', p: ['Vineyard visits on Vesuvius and mozzarella farms in the countryside add a taste of the region.'] },
      { h: 'Honest pros and cons', p: ['Pros: great variety from one base. Cons: longer trips spend many hours on the road and give short stops. Suits travellers with three days or more. Less suited to those with only a single day.'] },
    ],
    choose: ['Compare time at the destination with time on the road.', 'See whether tickets and ferries are included.', 'Confirm the departure point in Naples.', 'Check the return time.'],
    faqs: [
      { q: 'What is the best day trip from Naples?', a: 'Pompeii is the classic choice. The Amalfi Coast is the pick for scenery and Capri for sea and views.' },
      { q: 'Can I do two trips in a day?', a: 'Some tours combine Pompeii and Vesuvius, but combining distant places makes for a rushed day.' },
      REVIEWS_FAQ,
    ],
    terms: ['from naples', 'day trip', 'pompeii', 'amalfi', 'capri', 'vesuvius', 'sorrento', 'herculaneum', 'ischia', 'positano', 'caserta', 'paestum'], related: ['best-pompeii-tours-naples', 'best-amalfi-coast-day-trips-from-naples', 'best-capri-day-trips-from-naples', 'best-vesuvius-tours-naples', 'best-tours-in-naples'],
  },
  {
    ...G, slug: 'how-to-visit-pompeii', title: 'How to Visit Pompeii from Naples',
    seoTitle: 'How to Visit Pompeii from Naples: Tickets, Transport, Timing and What to Bring',
    description: 'How to visit Pompeii: how to get there from Naples, ticket and guide options, how long to allow, what to bring and when to go.',
    intro: ['Pompeii is large and mostly open air, so planning pays off. Decide whether you want a guide, how you will get there and which part of the day suits you.', 'Check current ticket types, prices and opening times on the tour page or the official site.'],
    sections: [
      { h: 'Getting there', p: ['You can take the local Circumvesuviana train from Naples to the Pompei Scavi stop, join a tour with transport, or drive. Trains are cheap but crowded in summer.'] },
      { h: 'Tickets and guides', p: ['Entry tickets are sold online and at the gate. A guide adds context and often helps you avoid queues. Compare what each option includes.'] },
      { h: 'How long to allow', p: ['A guided highlights visit takes two to three hours. A self-guided visit can fill half a day or more.'] },
      { h: 'What to bring', p: ['Wear comfortable shoes with good grip, bring water, sun protection and a light bag. Shade is limited and the stone paving is uneven.'] },
    ],
    choose: ['Check that entry is included.', 'Choose morning or late afternoon in summer.', 'Carry water and a hat.', 'Confirm the meeting point.'],
    faqs: [
      { q: 'How do I get from Naples to Pompeii?', a: 'By Circumvesuviana train, by organised tour or by car. The train takes around half an hour.' },
      { q: 'Is Pompeii worth it?', a: 'Yes. It is one of the most complete ancient sites in the world.' },
    ],
    terms: ['pompeii', 'pompei'], related: ['best-pompeii-tours-naples', 'pompeii-or-herculaneum', 'naples-3-day-itinerary'],
  },
  {
    ...G, slug: 'pompeii-or-herculaneum', title: 'Pompeii or Herculaneum: Which Should You Visit?',
    seoTitle: 'Pompeii or Herculaneum: Which Roman Site Is Better to Visit from Naples?',
    description: 'Pompeii or Herculaneum: how the two sites differ in size, preservation and crowds, and how to choose or combine them.',
    intro: ['Both towns were buried by Vesuvius in 79 AD, but they feel very different. Choosing depends on your time, energy and interests.', 'If you can, see both. If not, this guide helps you pick.'],
    sections: [
      { h: 'Pompeii', p: ['A large, open city with streets, a forum, theatres, bakeries and an amphitheatre. It gives the sense of scale, but needs time and energy.'] },
      { h: 'Herculaneum', p: ['A smaller seaside town buried more deeply, so upper floors, wooden beams and mosaics survived better. It is compact and calmer.'] },
      { h: 'How to choose', p: ['Choose Pompeii for scale and the full picture. Choose Herculaneum for detail, a shorter visit and fewer people. Combine both if you have a full day.'] },
      { h: 'Getting to each', p: ['Both are on the Circumvesuviana line from Naples, with their own stops. Herculaneum is closer.'] },
    ],
    choose: ['Count your hours.', 'Check the weather and heat.', 'Choose guided if you want context.', 'Combine only if you can allow time for both.'],
    faqs: [
      { q: 'Can I see both in one day?', a: 'Yes. Several tours combine them, though it is a full day.' },
      { q: 'Which is better for children?', a: 'Herculaneum is easier for young children because it is smaller. Pompeii suits older children.' },
    ],
    terms: ['pompeii', 'herculaneum', 'ercolano'], related: ['best-pompeii-tours-naples', 'best-herculaneum-tours-naples', 'how-to-visit-pompeii'],
  },
  {
    ...G, slug: 'naples-3-day-itinerary', title: 'Naples 3-Day Itinerary',
    seoTitle: 'Naples 3-Day Itinerary: Old Town, Pompeii and the Amalfi Coast or Capri',
    description: 'A three-day plan for Naples: the historic centre and food on day one, Pompeii and Vesuvius on day two, and the Amalfi Coast or Capri on day three.',
    intro: ['Three days gives you the city and two of its big excursions. This plan balances sightseeing, food and travel time.', 'Swap days around to fit weather and ticket times.'],
    sections: [
      { h: 'Day 1: the old city', p: ['Walk Spaccanapoli and the historic centre, visit the cathedral or the archaeological museum, and eat pizza for lunch. In the evening, stroll the seafront near Castel dell’Ovo.'] },
      { h: 'Day 2: Pompeii and Vesuvius', p: ['Take a guided visit to Pompeii in the morning, then continue to the volcano or a winery on its slopes. Return to Naples for dinner.'] },
      { h: 'Day 3: coast or island', p: ['Choose the Amalfi Coast for scenery by road or Capri for a day on the water. Both are long days, so go early.'] },
      { h: 'If you have a fourth day', p: ['Add Herculaneum, the underground city or a cooking class.'] },
    ],
    choose: ['Book the big day trips first.', 'Leave flexibility for weather.', 'Keep the first evening light.', 'Pack comfortable shoes.'],
    faqs: [
      { q: 'Is three days enough for Naples?', a: 'Yes for a first visit with two excursions. A fourth day adds breathing room.' },
      { q: 'Should I stay in Naples or Sorrento?', a: 'Naples suits culture and food. Sorrento is calmer and closer to the coast.' },
    ],
    terms: ['pompeii', 'amalfi', 'capri', 'pizza', 'walking', 'vesuvius', 'underground'], related: ['best-tours-in-naples', 'best-day-trips-from-naples', 'where-to-stay-in-naples', 'best-time-to-visit-naples'],
  },
  {
    ...G, slug: 'best-time-to-visit-naples', title: 'Best Time to Visit Naples',
    seoTitle: 'Best Time to Visit Naples: Weather, Crowds and Seasonal Tips',
    description: 'When to visit Naples: weather by season, crowds at Pompeii and on the coast, and how the sea affects boat trips.',
    intro: ['Naples has a mild climate, but the best time depends on what you want to do. Excursions and boat trips depend on weather more than city sightseeing does.', 'Check the forecast close to your dates.'],
    sections: [
      { h: 'Spring and autumn', p: ['April to early June and September to October are usually the most comfortable. Days are warm, sites are open and the sea is calm enough for boats.'] },
      { h: 'Summer', p: ['July and August are hot and busy. Pompeii has little shade, and the coast is crowded. Go early in the day and plan swim breaks.'] },
      { h: 'Winter', p: ['Winters are mild but can be rainy. Crowds are smaller, but some boat services run less often or stop.'] },
      { h: 'Sea trips', p: ['Capri and island boats depend on sea conditions in every season.'] },
    ],
    choose: ['Book early for summer.', 'Plan outdoor sites for the morning.', 'Carry a light rain layer in winter.', 'Keep a spare day for weather.'],
    faqs: [
      { q: 'When is Naples cheapest to visit?', a: 'Winter outside the holidays is usually quieter and cheaper.' },
      { q: 'Is Naples too hot in August?', a: 'It can be very hot. Early starts and indoor sites in the afternoon help.' },
    ],
    terms: [], related: ['naples-3-day-itinerary', 'best-tours-in-naples', 'getting-around-naples-guide'],
  },
  {
    ...G, slug: 'where-to-stay-in-naples', title: 'Where to Stay in Naples',
    seoTitle: 'Where to Stay in Naples: Best Areas for Sightseeing, Food and Day Trips',
    description: 'Where to stay in Naples: the historic centre, Chiaia, the seafront, the station area and Vomero, and which suits your trip.',
    intro: ['Naples is spread out, and each area has a different feel. Choose by what matters most: sights, calm, food or transport.', 'Check current hotel details yourself, as we do not sell rooms.'],
    sections: [
      { h: 'Historic centre', p: ['Right among the main sights, lively and noisy. Best for first-time visitors who want to walk everywhere.'] },
      { h: 'Chiaia and the seafront', p: ['Calmer and more elegant, with shops, the waterfront promenade and views of the bay. A good base for couples.'] },
      { h: 'Near the central station', p: ['Handy for trains to Pompeii and Sorrento and often cheaper, but the surroundings are rougher.'] },
      { h: 'Vomero', p: ['A residential hill with views and a quieter feel, linked to the centre by funicular and metro.'] },
    ],
    choose: ['Pick by transport needs.', 'Check noise levels.', 'Read recent reviews.', 'Consider arrival time at night.'],
    faqs: [
      { q: 'What is the best area to stay in Naples?', a: 'The historic centre or Chiaia for most first-time visitors.' },
      { q: 'Is it better to stay in Naples or Sorrento?', a: 'Naples for culture and food, Sorrento for a calmer base on the coast.' },
    ],
    terms: [], related: ['naples-3-day-itinerary', 'getting-around-naples-guide', 'best-tours-in-naples'],
  },
  {
    ...G, slug: 'getting-around-naples-guide', title: 'Getting Around Naples',
    seoTitle: 'Getting Around Naples: Metro, Circumvesuviana, Ferries, Taxis and Walking',
    description: 'How to get around Naples: the metro and funiculars, the Circumvesuviana to Pompeii and Sorrento, ferries to the islands, taxis and safety tips.',
    intro: ['Central Naples is walkable, and public transport covers the rest. The trains and ferries to Pompeii, Sorrento and the islands start here.', 'Check current timetables and ticket rules on the official operators’ sites.'],
    sections: [
      { h: 'Metro and funiculars', p: ['The metro links the station, the centre and outer districts, and funiculars climb to Vomero. Some stations are decorated as public art.'] },
      { h: 'Trains to Pompeii and Sorrento', p: ['The Circumvesuviana runs from Naples to Herculaneum, Pompeii and Sorrento. It can be crowded, so keep bags close.'] },
      { h: 'Ferries and boats', p: ['Ferries to Capri, Ischia and Procida leave from the port. Services depend on the season and the sea.'] },
      { h: 'Taxis and safety', p: ['Use official taxis, ask about fares before getting in and keep valuables out of sight, especially on crowded trains.'] },
    ],
    choose: ['Buy tickets from official machines.', 'Validate where required.', 'Allow extra time for delays.', 'Keep bags in front of you.'],
    faqs: [
      { q: 'Do I need a car in Naples?', a: 'No. Driving is difficult and parking scarce. Use trains, ferries or a tour with transport.' },
      { q: 'Is public transport safe?', a: 'Yes with normal care. Watch for pickpockets in crowds.' },
    ],
    terms: [], related: ['where-to-stay-in-naples', 'naples-3-day-itinerary', 'how-to-visit-pompeii'],
  },
];
