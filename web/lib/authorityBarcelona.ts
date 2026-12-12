// Barcelona authority pages: "best tours" rankings plus information guides. Same model as Rome, Florence,
// Venice, Milan, Naples and Paris: practical, checkable information paired with a live list of our own tours matching `terms`.
// No prices, ratings, review counts, opening hours or fee amounts are hardcoded here: those come from the
// API or from the official sources named in the text. The tours API reads at most 12 terms per page.

import type { AuthorityPage } from './authority';

const P = { country: 'spain', city: 'barcelona' };
const G = { ...P, guide: true };

const REVIEWS_FAQ = { q: 'Are the reviews on these tours from GlobeWithLocals customers?', a: 'No. GlobeWithLocals is new. Where a tour shows reviews, they are guest reviews of this same tour from another booking platform, and each page says so. Reviews from guests who book with us are added as they come in.' };
const WA_FAQ = { q: 'Can I talk to someone before booking?', a: 'Yes. Message us on WhatsApp and we will help you choose a tour and a date.' };

const SAGRADA_TERMS = ['sagrada fam', 'gaudí day out', 'gaudí highlights', 'full-day gaudí', 'barcelona in a day'];
const PARK_TERMS = ['park güell', 'hilltop park'];

export const BARCELONA_PAGES: AuthorityPage[] = [
  {
    ...P, slug: 'best-tours-in-barcelona', title: 'Best Tours in Barcelona', seoTitle: 'Best Tours in Barcelona: Top-Reviewed Guided Tours, Tickets and Day Trips',
    description: 'How to pick the best tours in Barcelona: the Sagrada Família, Park Güell, Gaudí houses, the Gothic Quarter, tapas walks, flamenco, sailing and Montserrat.',
    intro: [
      'Barcelona packs a great deal into a compact city: Gaudí’s buildings, a medieval old town, a working waterfront and mountains within day-trip distance. Several headline sights work with timed entry, so a little planning goes a long way.',
      'This page ranks the tours on GlobeWithLocals by how many travellers have reviewed them on another booking platform, then explains how to choose between them. Every tour below is run by a local operator who confirms your date before you pay in full.',
    ],
    sections: [
      { h: 'What to book first in Barcelona', p: ['Start with anything that runs on a timed ticket or a fixed departure: the Sagrada Família, Park Güell, Casa Batlló, an evening flamenco show and any day trip. Place those on your calendar, then fit walks, tapas and time by the sea around them.'] },
      { h: 'Guided tour, ticket only, or private', p: ['A guide gives you context, which matters in Gaudí’s buildings where the symbolism is easy to miss. A ticket with an audio guide suits travellers who prefer their own pace. Small-group and private formats usually cost more per person but let you ask more and adapt the visit.'] },
      { h: 'How many days in Barcelona', p: ['Three days covers the headline sights at a steady pace. A fourth or fifth day leaves room for Montserrat, the Girona area or a slower day on the waterfront and in the neighbourhoods.'] },
      { h: 'Honest pros and cons', p: ['Pros: remarkable architecture, excellent food, a beach in the city and a very wide choice of experiences. Cons: crowds and timed queues at the major sights, pickpockets in busy areas and warm, busy summers. Suits first-time and returning visitors alike. Less suited to anyone who wants a quiet, uncrowded city break in peak season.'] },
    ],
    choose: ['Check the meeting point and how you will get there.', 'See what the ticket includes and what is extra.', 'Leave travel time between timed visits.', 'Message us if you want help matching a tour to your dates.'],
    faqs: [
      { q: 'What are the best tours in Barcelona?', a: 'Sagrada Família and Park Güell visits, Gaudí house interiors, Gothic Quarter walks, tapas tours, flamenco evenings, sailing trips and Montserrat day trips are the main choices. The list on this page is ordered by review count.' },
      { q: 'Should I book Barcelona tours in advance?', a: 'Yes for timed sights, day trips and shows, especially in busy months. Check the date options on each tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: [], related: ['top-rated-tours-in-barcelona', 'best-sagrada-familia-tours-barcelona', 'best-park-guell-tours-barcelona', 'best-gothic-quarter-tours-barcelona', 'best-montserrat-tours-from-barcelona', 'barcelona-3-day-itinerary', 'best-time-to-visit-barcelona'],
  },
  {
    ...P, topRated: true, slug: 'top-rated-tours-in-barcelona', title: 'Top-Rated Tours in Barcelona', seoTitle: 'Top-Rated Tours in Barcelona: Highest-Rated Guided Tours and Experiences',
    description: 'The highest-rated tours in Barcelona, ranked by traveller rating with a minimum review count: Gaudí, walks, food, flamenco and the sea, with live prices.',
    intro: [
      'These are the best-rated tours in Barcelona that we offer, ranked by traveller rating. To keep the list meaningful, a tour needs a minimum number of reviews to appear, and transfers, coach trips and open-top bus rides are left out so that the list compares similar experiences.',
      'The ratings come from travellers who took the same tour through another booking platform. GlobeWithLocals is new, so these are not reviews of bookings made with us, and each card says so. Prices are per person and update live.',
    ],
    sections: [
      { h: 'How we rank these tours', p: ['We sort by average rating first and by the number of reviews second, and we require a minimum number of reviews so that a handful of five-star ratings cannot push a tour to the top.'] },
      { h: 'What the ratings do and do not tell you', p: ['A high rating means most travellers were happy with the host, the timing and the organisation. It does not tell you whether the tour suits you. A tapas walk and a Gaudí visit can both rate highly and be completely different days. Read the tour page for the duration, the meeting point and what is included.'] },
      { h: 'If your favourite sight is not listed', p: ['Large, busy attractions often score a little lower than small walks and classes because of queues and crowds that no guide controls. Each major sight has its own page with every option we list for it.'] },
    ],
    choose: ['Look at the number of reviews as well as the rating.', 'Match the tour to the kind of day you want, not only to the score.', 'Check the language of the tour.', 'Message us on WhatsApp if you want help choosing a date.'],
    faqs: [
      { q: 'What are the best-rated tours in Barcelona?', a: 'The list above ranks them by rating with a minimum number of reviews. It updates as the review data changes.' },
      REVIEWS_FAQ,
      { q: 'Are the prices on this page up to date?', a: 'Yes. Prices are per person and are read live from each tour page.' },
    ],
    terms: [], related: ['best-tours-in-barcelona', 'best-gaudi-tours-barcelona', 'best-food-tours-barcelona', 'best-flamenco-shows-barcelona', 'barcelona-3-day-itinerary'],
  },
  {
    ...P, slug: 'best-sagrada-familia-tours-barcelona', title: 'Best Sagrada Família Tours', seoTitle: 'Best Sagrada Família Tours: Guided Visits, Tower Options and Gaudí Combos',
    description: 'Sagrada Família tours in Barcelona: timed-entry tickets, guided visits, tower add-ons and combined days with Park Güell, and how to choose.',
    intro: [
      'The Sagrada Família is Gaudí’s great basilica and the sight most visitors put first. Construction is still under way: the central Tower of Jesus Christ reached its full height in 2026, while other works on the building continue.',
      'The tours below include audio-guide visits, expert-led guided tours, small groups, tower upgrades and half-day pairings with Park Güell.',
    ],
    sections: [
      { h: 'Timed entry', p: ['The official basilica site states that tickets are only valid for the time chosen, so late arrivals may not be admitted. Aim to be there ahead of your slot, and check the official site for current opening arrangements.'] },
      { h: 'Towers', p: ['Visitors take a lift up the towers and walk down on foot. The official site says the towers are not suitable for wheelchair users, for people with mobility problems and for several other conditions, and that bags are not allowed in them. Read the tour page to see whether the tower is included or an upgrade.'] },
      { h: 'Guided visit or audio guide', p: ['A guide explains the facades and the symbolism that most people walk past. An audio-guide ticket lets you move at your own speed. A small group is easier to hear inside a busy nave.'] },
      { h: 'Honest pros and cons', p: ['Pros: one of the most remarkable interiors in Europe, and a guide adds a lot. Cons: security checks, crowds and strict entry times. Suits almost every visitor. Less suited to anyone who dislikes queues, and the towers are not for people uneasy with heights or tight spaces.'] },
    ],
    choose: ['Check whether tower access is included.', 'Arrive before your time slot.', 'Read the dress rules and leave large bags behind.', 'Pair it with Park Güell on the same day only if you are happy to be busy.'],
    faqs: [
      { q: 'Is the Sagrada Família finished?', a: 'The central tower reached its full height in 2026, but works on the basilica continue. Check the official website for the current state of the building and of visiting.' },
      { q: 'Do I need to book Sagrada Família tickets in advance?', a: 'The official site says entry is by the time you choose, and booking ahead is the safest way to get a slot. Check availability on the official site or on the tour page.' },
      { q: 'Can children go up the towers?', a: 'The official site sets age rules for the towers, including that young children cannot go up. Check them before booking.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: SAGRADA_TERMS, related: ['how-to-visit-the-sagrada-familia', 'best-park-guell-tours-barcelona', 'best-gaudi-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-park-guell-tours-barcelona', title: 'Best Park Güell Tours', seoTitle: 'Best Park Güell Tours: Guided Visits, Entry Tickets and Gaudí Combos',
    description: 'Park Güell tours in Barcelona: Monumental Zone tickets, guided walks, small groups and combined days with the Sagrada Família, and how to choose.',
    intro: [
      'Park Güell is Gaudí’s hillside park of mosaics, columns and city views. Only a small part of the park is the ticketed Monumental Zone, which is where the famous terrace and mosaic work are found.',
      'The tours below include entry tickets, guided walks and half-day combinations with the Sagrada Família.',
    ],
    sections: [
      { h: 'What needs a ticket', p: ['The official site says the regulated tourist area occupies only a small part of the park, and that the rest is free to enter. It also says tickets for the park must be bought in advance and online, so book a date before you go.'] },
      { h: 'Guided walk or ticket only', p: ['A guide explains the mosaics, the symbolism and the story of the original housing plan. A ticket-only option leaves you free to wander. Short guided walks usually take about an hour.'] },
      { h: 'Hills and heat', p: ['The park is on a slope with steps and uneven paths, and shade is limited on sunny days. Wear comfortable shoes and bring water.'] },
      { h: 'Honest pros and cons', p: ['Pros: playful architecture and a fine view over the city. Cons: crowds on the main terrace and a steep approach. Suits most visitors who like Gaudí. Less suited to anyone who finds hills and steps difficult.'] },
    ],
    choose: ['Check whether entry is included in the price.', 'Confirm the meeting point.', 'Go early or late for a calmer visit.', 'Wear sturdy shoes.'],
    faqs: [
      { q: 'Is all of Park Güell ticketed?', a: 'No. The official site says only a small part is the regulated tourist area, and the rest of the park is free to enter.' },
      { q: 'How long does a Park Güell visit take?', a: 'Guided walks often last about an hour. Allow longer if you want to explore on your own.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: PARK_TERMS, related: ['how-to-visit-park-guell', 'best-sagrada-familia-tours-barcelona', 'best-gaudi-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-gaudi-tours-barcelona', title: 'Best Gaudí Tours', seoTitle: 'Best Gaudí Tours in Barcelona: Houses, Park Güell, Sagrada Família and Modernisme',
    description: 'Gaudí tours in Barcelona: the Sagrada Família, Park Güell, Casa Batlló, Casa Vicens, bike and Segway routes and Modernisme walks, and how to choose.',
    intro: [
      'Gaudí’s work is spread across the city, from the basilica in the north to hilltop gardens and townhouses in the centre. The centenary of his death fell in 2026, which put his buildings in the news again.',
      'The tours below range from single-building visits to whole-day trails by foot, bicycle and Segway.',
    ],
    sections: [
      { h: 'Which buildings', p: ['The main Gaudí sights are the Sagrada Família, Park Güell, Casa Batlló, Casa Milà (La Pedrera) and Casa Vicens. Some tours add less-visited works such as Bellesguard Tower or the crypt in the Colònia Güell.'] },
      { h: 'Inside or outside', p: ['A walk or ride past the facades shows you how the buildings fit the city. An interior visit is where the detail is. Check whether entry tickets are included, as many routes only pass the buildings.'] },
      { h: 'Walk, ride or day tour', p: ['Walking tours go slowly and are easy to follow. Bike, e-bike and Segway routes cover more ground and are fun if you are comfortable on wheels. Full-day tours combine several interiors.'] },
      { h: 'Honest pros and cons', p: ['Pros: unmistakable architecture and strong stories. Cons: several sights need separate timed tickets and the buildings can be crowded. Suits architecture and design lovers. Less suited to travellers who prefer food and beaches to buildings.'] },
    ],
    choose: ['Check which interiors are included.', 'Decide between a walk and a ride.', 'Book timed sights first.', 'Pick the language that suits you.'],
    faqs: [
      { q: 'What is the best way to see Gaudí in Barcelona?', a: 'A guided visit to the Sagrada Família and Park Güell plus one house interior is a good first plan. Add a Gaudí-themed walk or ride if you want the wider story.' },
      { q: 'Is the Palau de la Música a Gaudí building?', a: 'No. It is a Modernist concert hall by Lluís Domènech i Montaner, which is why it is often visited alongside Gaudí’s work.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['gaudí', 'modernist', 'modernisme', 'casa vicens', 'casa batlló', 'bellesguard', 'amatller', 'pedrera'], related: ['best-sagrada-familia-tours-barcelona', 'best-park-guell-tours-barcelona', 'best-casa-batllo-and-gaudi-houses-barcelona', 'best-bike-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-casa-batllo-and-gaudi-houses-barcelona', title: 'Best Casa Batlló and Gaudí House Visits', seoTitle: 'Best Casa Batlló and Modernist House Visits in Barcelona',
    description: 'Casa Batlló, Casa Vicens, Casa Amatller and other Modernist house visits in Barcelona: audio-guide entries, expert-led tours and how to choose.',
    intro: [
      'Casa Batlló is a remodel of an existing building by Gaudí, and Casa Vicens is recognised as his first major house. Nearby, Casa Amatller and other Modernist mansions show how different architects approached the same movement.',
      'The tours below cover entry tickets, audio-guide visits and guided walks that include house interiors.',
    ],
    sections: [
      { h: 'Casa Batlló', p: ['A visit usually follows a set route through the main floor, the light well and the roof, often with a multimedia or audio guide. Check the tour page for what your ticket includes.'] },
      { h: 'Casa Vicens and others', p: ['Casa Vicens is in the Gràcia district, away from the busiest streets. Casa Amatller sits on the same famous block as Casa Batlló. Smaller houses are quieter and often offer a guided visit.'] },
      { h: 'Timed entry', p: ['These houses usually admit visitors by time slot. Choose the earliest slot you can for a calmer visit.'] },
      { h: 'Honest pros and cons', p: ['Pros: intimate buildings with extraordinary detail. Cons: ticket prices can feel high for a short visit and rooms fill quickly. Suits design lovers. Less suited to travellers who are tight on time or budget and want just one Gaudí sight.'] },
    ],
    choose: ['Check whether the audio guide is included.', 'Choose an early slot.', 'Compare a single house with a multi-house walk.', 'Confirm the language of the commentary.'],
    faqs: [
      { q: 'Is Casa Batlló worth visiting inside?', a: 'If you enjoy Gaudí, yes. The interior is the part you cannot see from the street.' },
      { q: 'Can I see several houses in one day?', a: 'Yes. Some small-group walks link several interiors. Check what each ticket covers.' },
      REVIEWS_FAQ,
    ],
    terms: ['casa batlló', 'casa vicens', 'casa amatller', 'amatller', 'pedrera', 'modernist house', 'modernist mansion', 'bellesguard', 'three houses', 'modernist home'], related: ['best-gaudi-tours-barcelona', 'best-sagrada-familia-tours-barcelona', 'best-park-guell-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-montserrat-tours-from-barcelona', title: 'Best Montserrat Tours from Barcelona', seoTitle: 'Best Montserrat Tours from Barcelona: Rack Railway, Cable Car, Hikes and Wine Combos',
    description: 'Montserrat tours from Barcelona: the abbey and basilica, rack railway and cable car options, hikes, horse rides and winery pairings, and how to choose.',
    intro: [
      'Montserrat is a jagged mountain range northwest of Barcelona with a Benedictine abbey high on its slopes. It is one of the most popular day trips from the city.',
      'The tours below include coach days, rack-railway days, small-group walks, hikes and combinations with a winery or another sight.',
    ],
    sections: [
      { h: 'Getting there', p: ['The official Montserrat visitor site describes trains from Barcelona that link with the Cremallera rack railway and the cable car. On your own, the R5 line from Plaça Espanya is the usual route. Check current timetables before you travel.'] },
      { h: 'Coach, rack railway or hike', p: ['A coach is the simplest option with one meeting point. A rack-railway day adds the mountain train. Small-group walks and guided hikes show the rock formations on foot. Horse-riding days are also offered.'] },
      { h: 'Combined days', p: ['Several tours pair Montserrat with a winery, a tasting lunch or a visit to the Sagrada Família. They make a long day, so check the total hours.'] },
      { h: 'Honest pros and cons', p: ['Pros: dramatic scenery, a historic abbey and a change from the city. Cons: crowds at the basilica, queues for transport in busy periods and weather that can change quickly on the mountain. Suits most travellers with a spare day. Less suited to anyone who dislikes mountain roads.'] },
    ],
    choose: ['Check how long you get at the abbey.', 'See whether rack-railway or cable-car tickets are included.', 'Bring a layer, as it is cooler on the mountain.', 'Choose a hiking tour only if you are comfortable on uneven trails.'],
    faqs: [
      { q: 'How do I get to Montserrat from Barcelona?', a: 'Trains run from Barcelona-Plaça Espanya on the FGC network and connect with the rack railway and the cable car. Tours also go by coach or minibus. Check current timetables on the official Montserrat visitor site.' },
      { q: 'Is Montserrat better on a tour or on my own?', a: 'Both work. A tour handles the transport and adds context, while going alone gives you flexibility.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['montserrat'], related: ['best-day-trips-from-barcelona', 'best-tours-in-barcelona', 'getting-around-barcelona-guide', 'best-sagrada-familia-tours-barcelona'],
  },
  {
    ...P, slug: 'best-flamenco-shows-barcelona', title: 'Best Flamenco Shows in Barcelona', seoTitle: 'Best Flamenco Shows in Barcelona: Tablaos, Dinner Shows and Evening Walks',
    description: 'Flamenco shows in Barcelona: intimate tablaos, dinner evenings, tapas and show combinations and walks that end with a live performance.',
    intro: [
      'Flamenco comes from southern Spain, but Barcelona has a long tradition of tablaos, the small venues built for it. A live performance up close is very different from watching it on screen.',
      'The tours below include show tickets, dinner evenings and walking tours that finish with a performance.',
    ],
    sections: [
      { h: 'Which kind of venue', p: ['Small tablaos put you a few metres from the dancers and guitarists. Larger venues stage a fuller production. Some are inside themed sites, such as an open-air architectural village, while others are in the old town.'] },
      { h: 'Show only, with tapas, or with dinner', p: ['A show on its own is the shortest option. Adding tapas or a full dinner makes a longer evening. Check what is included and whether drinks cost extra.'] },
      { h: 'Walk plus show', p: ['Several evenings start with a guided walk and tapas in the old town, then move to a performance. They suit visitors who want one plan for the whole night.'] },
      { h: 'Honest pros and cons', p: ['Pros: intense and memorable live art in an intimate setting. Cons: small rooms, late finishes and seating you may not control. Suits couples, friends and music lovers. Less suited to young children or to anyone who wants a quiet night.'] },
    ],
    choose: ['Check what food and drink is included.', 'Ask how seating is allocated.', 'Confirm the start time and show length.', 'Plan how you will get back at night.'],
    faqs: [
      { q: 'Is flamenco in Barcelona authentic?', a: 'Barcelona venues host professional performers. The style is Andalusian rather than Catalan, so it is a different flavour from local traditions.' },
      { q: 'Can I choose my seat?', a: 'Seating is often assigned by the venue. Ask us if it matters to you.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['flamenco', 'tablao', 'tarantos'], related: ['best-gothic-quarter-tours-barcelona', 'best-food-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-food-tours-barcelona', title: 'Best Food Tours in Barcelona', seoTitle: 'Best Food Tours in Barcelona: Tapas Walks, Markets, Wine and Ham Tastings',
    description: 'Food tours in Barcelona: tapas crawls in El Born and the Gothic Quarter, market walks, paella tastings, vermouth, wine and Iberian ham.',
    intro: [
      'Barcelona eats in small plates, long lunches and late dinners. A food tour takes you to bars, markets and counters with someone who can explain what you are tasting.',
      'The tours below include walking tapas crawls, market visits, seated tastings and wine pairings.',
    ],
    sections: [
      { h: 'Choose a neighbourhood', p: ['The Gothic Quarter and El Born are the classic tapas areas. Barceloneta is known for seafood and rice dishes. Sant Antoni and Poble-sec have a more local feel.'] },
      { h: 'Walk or seated tasting', p: ['A walking tour makes several stops. A seated tasting of ham, cheese and wine stays in one place and goes deeper into the products.'] },
      { h: 'Dietary needs', p: ['Cured meat, seafood and eggs feature heavily. Tell the operator about allergies and dietary limits before booking so they can say what is possible.'] },
      { h: 'Honest pros and cons', p: ['Pros: delicious, social and a good way to find places to return to. Cons: eating times are late by many visitors’ standards and the food can add up to a full meal. Suits curious eaters. Less suited to strict diets and to very early dinners.'] },
    ],
    choose: ['Check how many stops and tastings are included.', 'See whether drinks are part of the price.', 'Ask about dietary options.', 'Plan a light meal before or after, not both.'],
    faqs: [
      { q: 'Do food tours in Barcelona include a full meal?', a: 'It varies. Some tapas crawls add up to dinner and others are lighter. Check the inclusions on the tour page.' },
      { q: 'Can children join?', a: 'Many walks welcome them, but wine tastings have age rules. Check the tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['tapas', 'food walk', 'food markets', 'paella', 'vermouth', 'tasting walk', 'ham ', 'tasting menu'], related: ['best-cooking-classes-barcelona', 'best-gothic-quarter-tours-barcelona', 'best-flamenco-shows-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-cooking-classes-barcelona', title: 'Best Cooking Classes and Workshops in Barcelona', seoTitle: 'Best Cooking Classes in Barcelona: Paella, Market Visits, Cocktails and Craft Workshops',
    description: 'Cooking classes and workshops in Barcelona: paella and crema catalana, market-to-table lessons, cocktail classes and hands-on craft sessions.',
    intro: [
      'A class turns a dish you enjoyed in a restaurant into something you can make at home. Paella is the favourite subject, and many classes begin with a visit to a market.',
      'The tours below include cooking classes, a cocktail lesson and hands-on craft workshops such as mosaic and pottery.',
    ],
    sections: [
      { h: 'Cooking or craft', p: ['Cooking classes end at the table with what you have made. Craft workshops leave you with an object to take home, such as a mosaic or a piece of pottery.'] },
      { h: 'Time needed', p: ['Most classes last two to four hours. Market-to-table sessions take longer. Check the duration before pairing a class with a timed visit.'] },
      { h: 'Language and setting', p: ['Classes run in teaching kitchens, studios and restaurants. Check the teaching language and the group size.'] },
      { h: 'Honest pros and cons', p: ['Pros: hands-on, sociable and a good plan for a rainy day. Cons: several hours indoors and mostly standing. Suits food lovers and many families. Less suited to travellers with only a day or two of sightseeing.'] },
    ],
    choose: ['Check what you make and what you take home.', 'Look at the group size.', 'Ask about allergies, especially shellfish for paella.', 'Confirm the minimum age.'],
    faqs: [
      { q: 'Do I need cooking experience?', a: 'No. Most classes are designed for beginners.' },
      { q: 'Can children take part?', a: 'Often yes. Check the age guidance on the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['cooking class', 'paella workshop', 'paella class', 'paella and crema', 'arrossada', 'cocktail class', 'workshop', 'mosaic', 'pottery'], related: ['best-food-tours-barcelona', 'best-gothic-quarter-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-bike-tours-barcelona', title: 'Best Bike and Segway Tours in Barcelona', seoTitle: 'Best Bike, E-Bike and Segway Tours in Barcelona: City Rides, Gaudí Routes and Montjuïc',
    description: 'Bike, e-bike, Segway and scooter tours in Barcelona: city highlights, Gaudí routes, Montjuïc, the seafront and tapas stops, and how to choose.',
    intro: [
      'The city centre is flat enough for a bicycle, and the seafront has a long, easy route. Wheels let you cover Gaudí’s Eixample, the old town and the beaches in a single outing.',
      'The tours below include bike and e-bike rides, Segway tours, electric scooters and rides with a tapas stop.',
    ],
    sections: [
      { h: 'Pedal, electric or Segway', p: ['An e-bike helps with the climb up Montjuïc. A standard bike suits the flat central routes. A Segway is easy to learn, and tours normally include training first.'] },
      { h: 'Which route', p: ['Routes either link the Gaudí sights, follow the old town and seafront, or climb Montjuïc for views. Evening and sunset rides are also offered.'] },
      { h: 'Traffic and confidence', p: ['Barcelona has many bike lanes, but junctions and pedestrians on the seafront need attention. Check the minimum age and height for children.'] },
      { h: 'Honest pros and cons', p: ['Pros: fun, efficient and a great first-day overview. Cons: weather, crowded promenades and some hills. Suits active visitors and confident riders. Less suited to nervous cyclists.'] },
    ],
    choose: ['Check the distance and duration.', 'Ask whether helmets are provided.', 'Confirm age and height limits.', 'Dress for the weather.'],
    faqs: [
      { q: 'Is cycling in Barcelona safe?', a: 'Guided groups use sensible routes, but you should be comfortable riding around other people. Ask the operator if unsure.' },
      { q: 'What if it rains?', a: 'Policies differ. Check the tour page or message us.' },
      REVIEWS_FAQ,
    ],
    terms: ['bike', 'e-bike', 'cycle', 'segway', 'scooter', 'bicycle'], related: ['best-gaudi-tours-barcelona', 'best-gothic-quarter-tours-barcelona', 'best-tours-in-barcelona', 'getting-around-barcelona-guide'],
  },
  {
    ...P, slug: 'best-sailing-and-boat-tours-barcelona', title: 'Best Sailing and Boat Tours in Barcelona', seoTitle: 'Best Sailing and Boat Tours in Barcelona: Sunset Sails, Catamarans and Yachts',
    description: 'Sailing and boat tours in Barcelona: sunset sails, catamarans, small yachts with drinks and tapas, swim stops and learn-to-sail sessions.',
    intro: [
      'Seeing Barcelona from the water gives you the skyline, the beaches and the hills in one view. Most trips leave from Port Olímpic or Port Vell.',
      'The tours below include shared sails, catamarans, small-group yachts and sunset trips with drinks or tapas.',
    ],
    sections: [
      { h: 'Shared or private', p: ['A shared sail is a good value way to get out on the water with a small group. A private charter gives you the boat to yourselves for a celebration or a quiet evening.'] },
      { h: 'Day or sunset', p: ['Daytime sails suit swim stops and photography. Sunset sails are the most popular, and the time of sunset moves a lot through the year, so check your departure time for your date.'] },
      { h: 'What is included', p: ['Many trips include drinks and snacks, and some add a swim stop or paddleboards. Check what is covered, as the extras vary.'] },
      { h: 'Honest pros and cons', p: ['Pros: relaxing, scenic and good for groups. Cons: weather and sea conditions can change plans, and some sails are short. Suits couples, friends and families with older children. Less suited to anyone prone to seasickness.'] },
    ],
    choose: ['Check the meeting point and the departure marina.', 'See what food and drinks are included.', 'Ask about the cancellation policy for bad weather.', 'Bring a layer, as it can be cooler on the water.'],
    faqs: [
      { q: 'How long are sailing trips in Barcelona?', a: 'Most are around two hours, and some are shorter or longer. Check each tour page.' },
      { q: 'What happens if the weather is bad?', a: 'The operator decides based on sea conditions and will offer a change or refund under its policy. Check the tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['sail', 'catamaran', 'yacht', 'gulet', 'sunset cruise'], related: ['best-food-tours-barcelona', 'best-bike-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-gothic-quarter-tours-barcelona', title: 'Best Gothic Quarter Tours', seoTitle: 'Best Gothic Quarter Tours in Barcelona: Walking Tours, El Born and Roman Barcelona',
    description: 'Gothic Quarter tours in Barcelona: history walks, Roman Barcelona, El Born, the cathedral, evening ghost walks and family routes.',
    intro: [
      'The Gothic Quarter is the old heart of Barcelona, where Roman remains sit beside medieval lanes, squares and the cathedral. Next to it, El Born adds more old streets and a famous basilica.',
      'The tours below include history walks, evening walks, family routes and visits that add the cathedral.',
    ],
    sections: [
      { h: 'What a walk covers', p: ['Common stops include the cathedral, Plaça Sant Jaume, the Roman walls and quiet squares. The exact route varies by guide, and some walks continue into El Born.'] },
      { h: 'History, ghosts or family', p: ['A history walk covers Roman and medieval Barcelona. After-dark walks use legends and darker history. Family tours keep the pace light and the stories short.'] },
      { h: 'Language and group size', p: ['Many walks run in English, and some in other languages. Small groups are easier to hear in narrow lanes.'] },
      { h: 'Honest pros and cons', p: ['Pros: atmosphere and stories in a compact, walkable area. Cons: crowds, narrow lanes and pickpockets in busy squares. Suits first-time visitors. Less suited to anyone who dislikes crowds.'] },
    ],
    choose: ['Check the language and group size.', 'Keep valuables close in crowded spots.', 'Choose an evening start for atmosphere.', 'Wear comfortable shoes.'],
    faqs: [
      { q: 'How long is a Gothic Quarter walk?', a: 'Most take two to three hours. Check the tour page.' },
      { q: 'Is the cathedral included?', a: 'Some tours include entry and others only view it from outside. Check the inclusions.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['gothic quarter', 'old quarter', 'el born', 'roman barcelona', 'medieval quarter', 'cathedral', 'santa maria del mar', 'old town'], related: ['best-food-tours-barcelona', 'best-flamenco-shows-barcelona', 'best-bike-tours-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-day-trips-from-barcelona', title: 'Best Day Trips from Barcelona', seoTitle: 'Best Day Trips from Barcelona: Montserrat, Girona, Costa Brava, Penedès and the Pyrenees',
    description: 'Day trips from Barcelona: Montserrat, Girona and Dalí country, the Costa Brava, Penedès wine country, the Pyrenees and PortAventura.',
    intro: [
      'Mountains, medieval towns, wine country and coves are all within a day’s reach of Barcelona. A day outside the city is a good change of pace after Gaudí and the old town.',
      'The tours below range from half-day outings to long full days.',
    ],
    sections: [
      { h: 'Mountains', p: ['Montserrat is the classic choice. Longer days head into the Pyrenees and across the border.'] },
      { h: 'Towns and coast', p: ['Girona has a well-kept medieval centre. The Costa Brava offers coves, villages and activities such as kayaking and snorkelling.'] },
      { h: 'Wine and family days', p: ['Penedès is known for cava and its wineries. PortAventura is a theme-park day for families.'] },
      { h: 'Honest pros and cons', p: ['Pros: great variety close to the city. Cons: travel time, traffic and seasonal conditions. Suits stays of four days or more. Less suited to very short visits.'] },
    ],
    choose: ['Compare time on site with time on the road.', 'See which entry tickets are included.', 'Check the meeting point and return time.', 'Confirm seasonal conditions for outdoor activities.'],
    faqs: [
      { q: 'What is the most popular day trip from Barcelona?', a: 'Montserrat is the classic choice, with Girona and the Costa Brava also popular.' },
      { q: 'Can I do two places in one day?', a: 'Some tours combine them, such as Montserrat with Girona and the coast. Expect a long day.' },
      REVIEWS_FAQ,
    ],
    terms: ['montserrat', 'girona', 'costa brava', 'penedès', 'pyrenees', 'portaventura', 'besalú', 'figueres', 'day trip', 'day out', 'dalí country', 'from barcelona'], related: ['best-montserrat-tours-from-barcelona', 'best-girona-and-costa-brava-day-trips-from-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...P, slug: 'best-girona-and-costa-brava-day-trips-from-barcelona', title: 'Best Girona and Costa Brava Day Trips', seoTitle: 'Best Girona and Costa Brava Day Trips from Barcelona: Dalí, Coves and Medieval Towns',
    description: 'Girona and Costa Brava day trips from Barcelona: the old town of Girona, Figueres and Dalí country, coastal villages, kayaking and snorkelling.',
    intro: [
      'Girona is a medieval city north of Barcelona, and the Costa Brava is the rocky coast beyond it. The area is also tied to the artist Salvador Dalí, with a museum in Figueres and links to nearby villages.',
      'The tours below include coach and train trips, Dalí-themed days and small-group days with sea activities.',
    ],
    sections: [
      { h: 'Girona', p: ['The old town has narrow lanes, a cathedral and city walls. Some day trips are guided and others give free time.'] },
      { h: 'Dalí country', p: ['Dalí-themed days link the museum in Figueres with coastal villages such as Cadaqués. They suit art lovers.'] },
      { h: 'Coast and activities', p: ['Small-group days on the Costa Brava often include kayaking, snorkelling and coastal walks. Bring swimwear and sun protection.'] },
      { h: 'Honest pros and cons', p: ['Pros: very different scenery from the city and a good mix of culture and sea. Cons: long days on the road and weather-dependent activities. Suits visitors with four days or more. Less suited to anyone who dislikes long journeys.'] },
    ],
    choose: ['Check how long you will spend on the road.', 'See which entry tickets are included.', 'For sea days, ask about weather changes.', 'Wear sturdy shoes for coastal paths.'],
    faqs: [
      { q: 'Is Girona worth a day trip from Barcelona?', a: 'Yes, if you enjoy old towns. Combined days add the coast or Dalí sights.' },
      { q: 'Can I visit by train?', a: 'Some tours use a high-speed train. Check the tour page for the format.' },
      REVIEWS_FAQ,
    ],
    terms: ['girona', 'costa brava', 'figueres', 'dalí', 'cadaqués', 'besalú', 'tossa', 'lloret'], related: ['best-day-trips-from-barcelona', 'best-montserrat-tours-from-barcelona', 'best-tours-in-barcelona'],
  },
  {
    ...G, slug: 'how-to-visit-the-sagrada-familia', title: 'How to Visit the Sagrada Família', seoTitle: 'How to Visit the Sagrada Família: Tickets, Towers, Dress Code and Tips',
    description: 'How to visit the Sagrada Família: timed entry, towers, dress code, bags, children, the best time to go and how to get there.',
    intro: [
      'A little planning makes the visit smoother. Decide whether you want a guide, whether to add a tower and what time suits you.',
      'Check current prices, opening times and rules on the official basilica website.',
    ],
    sections: [
      { h: 'Booking and timing', p: ['The official FAQ says tickets are only valid for the time chosen, and that buying in advance lets you skip the queue. Arrive ahead of your slot.'] },
      { h: 'Towers', p: ['You take lifts up and walk down. The official site lists restrictions, including no access for wheelchair users or walking aids, and no bags in the towers. Children under a set age cannot go up.'] },
      { h: 'Dress code and bags', p: ['The basilica is a Catholic church. The official site prohibits see-through clothing and swimwear and sets minimum lengths for trousers and skirts. All bags are checked at the entrance, and the site recommends leaving rucksacks at home to speed things up.'] },
      { h: 'Audio guide and quiet hours', p: ['Audio guides use the official app, so install it beforehand. The official site notes a quiet hour in the morning when earphones are required for any audio. Check the details for your date.'] },
      { h: 'Getting there', p: ['Metro stations are close to the basilica. See our getting around guide for transport tips.'] },
    ],
    choose: ['Pick your ticket type before booking.', 'Check whether towers are included.', 'Dress for a church.', 'Leave large bags behind.'],
    faqs: [
      { q: 'Is the Sagrada Família complete?', a: 'The central tower reached its full height in 2026, but works continue. Check the official site for the current state.' },
      { q: 'How long does a visit take?', a: 'Allow a couple of hours including security and, if you go up, the tower.' },
    ],
    terms: SAGRADA_TERMS, related: ['best-sagrada-familia-tours-barcelona', 'how-to-visit-park-guell', 'barcelona-3-day-itinerary'],
  },
  {
    ...G, slug: 'how-to-visit-park-guell', title: 'How to Visit Park Güell', seoTitle: 'How to Visit Park Güell: Tickets, the Monumental Zone, Free Areas and Tips',
    description: 'How to visit Park Güell: the ticketed Monumental Zone, the free parts of the park, booking, the hillside approach and the best time of day.',
    intro: [
      'Park Güell sits on a hill above the city. Only part of it needs a ticket, so it helps to know what you are paying for.',
      'Check current prices, hours and rules on the official Park Güell website.',
    ],
    sections: [
      { h: 'Ticketed and free areas', p: ['The official site says the regulated tourist area is only a small part of the park, and the rest is free-access nature and leisure space.'] },
      { h: 'Booking', p: ['The official site says tickets must be bought in advance and online. Choose your date before travelling and check how entry times work on the official page.'] },
      { h: 'The approach', p: ['The park is on a slope, with steps and gradients. Wear comfortable shoes and allow time for the walk from public transport.'] },
      { h: 'When to go', p: ['Early or late slots tend to be calmer, and midday sun can be strong. Bring water.'] },
    ],
    choose: ['Book online before you go.', 'Pick a slot outside midday.', 'Wear sturdy shoes.', 'Consider a guide for the symbolism.'],
    faqs: [
      { q: 'Is Park Güell free?', a: 'Part of it is. The Monumental Zone needs a ticket, according to the official site.' },
      { q: 'Can I buy tickets at the gate?', a: 'The official site says tickets must be bought in advance and online.' },
    ],
    terms: PARK_TERMS, related: ['best-park-guell-tours-barcelona', 'how-to-visit-the-sagrada-familia', 'barcelona-3-day-itinerary'],
  },
  {
    ...G, slug: 'barcelona-3-day-itinerary', title: 'Barcelona 3-Day Itinerary', seoTitle: 'Barcelona 3-Day Itinerary: Gaudí, the Gothic Quarter, Montjuïc and the Sea',
    description: 'A three-day plan for Barcelona: the Sagrada Família and Park Güell, the Gothic Quarter and tapas, Montjuïc, the waterfront and a flamenco evening.',
    intro: [
      'Three days gives you a satisfying first look at Barcelona. This plan groups nearby sights to cut down on travel.',
      'Check opening days and timed-entry rules before you fix the order.',
    ],
    sections: [
      { h: 'Day 1: Gaudí', p: ['Start at the Sagrada Família on a timed ticket, then head to Casa Batlló or another house on the Eixample grid. In the afternoon, visit Park Güell.'] },
      { h: 'Day 2: Old town and tapas', p: ['Walk through the Gothic Quarter and El Born in the morning, then take a tapas tour. End the day with a flamenco show.'] },
      { h: 'Day 3: Montjuïc and the sea', p: ['Spend the morning on Montjuïc, then go to the waterfront. Finish with a sunset sail.'] },
      { h: 'If you have a fourth day', p: ['Add Montserrat or a day to Girona and the Costa Brava.'] },
    ],
    choose: ['Fix timed tickets first.', 'Group sights by area.', 'Leave one meal unplanned.', 'Pack comfortable shoes.'],
    faqs: [
      { q: 'Is three days enough for Barcelona?', a: 'Enough for the highlights. A fourth or fifth day lets you slow down and add a day trip.' },
      { q: 'Can I fit Montserrat into three days?', a: 'Yes, by giving it one day and trimming something in the city.' },
    ],
    terms: ['sagrada fam', 'park güell', 'gothic quarter', 'casa batlló', 'montjuïc', 'flamenco', 'tapas', 'sail'], related: ['best-tours-in-barcelona', 'best-time-to-visit-barcelona', 'where-to-stay-in-barcelona', 'getting-around-barcelona-guide'],
  },
  {
    ...G, slug: 'best-time-to-visit-barcelona', title: 'Best Time to Visit Barcelona', seoTitle: 'Best Time to Visit Barcelona: Seasons, Crowds, Festivals and Weather',
    description: 'When to visit Barcelona: what each season is like, how crowds affect timed sights and when the main city festivals fall.',
    intro: [
      'Barcelona works all year. The season changes what a day feels like: beaches and boat trips favour warm weather, while architecture, museums and food do not mind a grey day.',
      'Check the forecast close to your dates.',
    ],
    sections: [
      { h: 'Spring and early autumn', p: ['These are popular for mild days and long walks. They are also busy, so book timed visits ahead.'] },
      { h: 'Summer', p: ['Long evenings and the beach are a pleasure, but it can be hot and crowded. Plan outdoor sights for the morning or evening.'] },
      { h: 'Winter', p: ['Days are shorter and cooler, but queues are often lighter. Indoor sights and food are as good as ever.'] },
      { h: 'Festivals', p: ['The city’s own sources describe Sant Jordi on 23 April with book and rose stalls, the night of Sant Joan on 23 June with bonfires and fireworks, and La Mercè around 24 September with concerts and street events. They can mean crowds and changes to hotels and transport, so check the official city agenda.'] },
    ],
    choose: ['Match outdoor plans to the season.', 'Carry a light rain layer.', 'Check festival dates.', 'Book timed sights early in busy periods.'],
    faqs: [
      { q: 'What is the best month to visit Barcelona?', a: 'Late spring and early autumn are favourites for many travellers, with pleasant weather and open beaches.' },
      { q: 'Is Barcelona worth visiting in winter?', a: 'Yes. Queues are often shorter and indoor sights, food and shows are excellent.' },
    ],
    terms: [], related: ['barcelona-3-day-itinerary', 'best-tours-in-barcelona', 'where-to-stay-in-barcelona'],
  },
  {
    ...G, slug: 'where-to-stay-in-barcelona', title: 'Where to Stay in Barcelona', seoTitle: 'Where to Stay in Barcelona: Best Areas for Sightseeing, Food and Transport',
    description: 'Where to stay in Barcelona: the Gothic Quarter and El Born, the Eixample, Gràcia, Barceloneta, Poble-sec and near Sants station.',
    intro: [
      'Barcelona’s neighbourhoods each have a different feel. A good base is close to a metro station and suits how you like to spend your evenings.',
      'Check current hotel details yourself, as we do not sell rooms.',
    ],
    sections: [
      { h: 'Gothic Quarter and El Born', p: ['Central and atmospheric, with the old town on your doorstep. It can be noisy at night, so check the exact street.'] },
      { h: 'Eixample', p: ['A grid of wide streets with many Modernist buildings, shops and restaurants. Good for Gaudí sights and for transport links.'] },
      { h: 'Gràcia and Barceloneta', p: ['Gràcia has a village feel with squares and cafes. Barceloneta is by the beach, lively in summer.'] },
      { h: 'Poble-sec and near Sants', p: ['Poble-sec is handy for Montjuïc and tapas bars. Near Sants station, you get quick rail links and the airport train.'] },
    ],
    choose: ['Check the walk to the nearest station.', 'Ask about a lift if you have heavy bags.', 'Check air conditioning in summer.', 'Read recent reviews.'],
    faqs: [
      { q: 'What is the best area for a first visit?', a: 'The Eixample or the edge of the Gothic Quarter put you close to many sights.' },
      { q: 'Should I stay outside the centre to save money?', a: 'It can work if you are close to a metro or train station. Compare travel time with the saving.' },
    ],
    terms: [], related: ['getting-around-barcelona-guide', 'barcelona-3-day-itinerary', 'best-tours-in-barcelona'],
  },
  {
    ...G, slug: 'getting-around-barcelona-guide', title: 'Getting Around Barcelona', seoTitle: 'Getting Around Barcelona: Metro, Tickets, Airport Links and Safety Tips',
    description: 'How to get around Barcelona: the metro, the T-casual and Hola Barcelona cards, the airport train, metro and Aerobús, night services and safety.',
    intro: [
      'Central Barcelona is walkable, and the metro covers what your feet cannot. Trains also reach the airport and Montserrat.',
      'Ticket types and fares change, so check them with the official transport operators.',
    ],
    sections: [
      { h: 'Tickets and cards', p: ['TMB describes the T-casual as a ticket for ten journeys for one person, priced by zones, which can be loaded on a card or a phone. The Hola Barcelona Travel Card gives unlimited travel for a set number of days. Check which suits your plans.'] },
      { h: 'From the airport', p: ['ATM lists the Rodalies R2 Nord train from Terminal 2 to Barcelona Sants and Passeig de Gràcia, with a free shuttle bus between terminals. The L9 Sud metro serves both terminals, and bus 46 and the Aerobús also link the airport to the city.'] },
      { h: 'A ticket warning', p: ['TMB says the T-casual is not valid at the Aeroport T1 and T2 metro stations. The Hola Barcelona card is valid there, and an Airport Ticket is available for others. Check before you travel.'] },
      { h: 'Nights and safety', p: ['The metro runs later at weekends and overnight services exist, so check the operator for your dates. Watch for pickpockets on busy lines and around major sights.'] },
    ],
    choose: ['Plan the route before leaving.', 'Check your ticket is valid for the airport stations.', 'Keep bags closed and in front of you.', 'Check works and strike notices.'],
    faqs: [
      { q: 'Do I need a car in Barcelona?', a: 'No. Parking and traffic make a car more trouble than help for sightseeing.' },
      { q: 'How do I get to Montserrat without a tour?', a: 'Take the FGC R5 line from Plaça Espanya and connect to the rack railway or cable car. Check current timetables with the official sites.' },
    ],
    terms: [], related: ['where-to-stay-in-barcelona', 'barcelona-3-day-itinerary', 'how-to-visit-the-sagrada-familia'],
  },
];
