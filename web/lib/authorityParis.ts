// Paris authority pages: "best tours" rankings plus information guides. Same model as Rome, Florence,
// Venice, Milan and Naples: practical, checkable information paired with a live list of our own tours matching `terms`.
// No prices, ratings, review counts, opening hours or fee amounts are hardcoded here: those come from the
// API or from the official sources named in the text. The tours API reads at most 12 terms per page.

import type { AuthorityPage } from './authority';

const P = { country: 'france', city: 'paris' };
const G = { ...P, guide: true };

const REVIEWS_FAQ = { q: 'Are the reviews on these tours from GlobeWithLocals customers?', a: 'No. GlobeWithLocals is new. Where a tour shows reviews, they are guest reviews of this same tour from another booking platform, and each page says so. Reviews from guests who book with us are added as they come in.' };
const WA_FAQ = { q: 'Can I talk to someone before booking?', a: 'Yes. Message us on WhatsApp and we will help you choose a tour and a date.' };

export const PARIS_PAGES: AuthorityPage[] = [
  {
    ...P, slug: 'best-tours-in-paris', title: 'Best Tours in Paris', seoTitle: 'Best Tours in Paris: Top-Reviewed Guided Tours, Tickets and Day Trips',
    description: 'How to pick the best tours in Paris: the Eiffel Tower, the Louvre, Seine cruises, Versailles, Montmartre, food walks, cooking classes and cabaret.',
    intro: [
      'Paris rewards planning. The famous sights are spread along both banks of the Seine, several of them work with timed entry, and the best afternoons are often the ones with nothing more than a neighbourhood and a good table.',
      'This page ranks the tours on GlobeWithLocals by how many travellers have reviewed them on another booking platform, then explains how to choose between them. Every tour below is run by a local operator who confirms your date before you pay in full.',
    ],
    sections: [
      { h: 'What to book first in Paris', p: ['Start with anything that runs on a timed ticket or a fixed departure: the Eiffel Tower, the Louvre, Versailles and an evening show. Place those on your calendar, then fit river cruises, neighbourhood walks and food experiences around them.'] },
      { h: 'Guided tour, ticket only, or private', p: ['A guide gives you context and a planned route, which matters in a museum as large as the Louvre or an estate as spread out as Versailles. A ticket suits travellers who prefer their own pace. Small-group and private formats usually cost more per person but let you ask more and adapt the visit.'] },
      { h: 'How many days in Paris', p: ['Three days covers the headline sights at a steady pace. A fourth or fifth day leaves room for Versailles or Giverny, a cooking class and slower walks in the Marais, Saint-Germain or Montmartre.'] },
      { h: 'Honest pros and cons', p: ['Pros: world-famous art and architecture, excellent food, a good public transport network and a very wide choice of experiences. Cons: queues and security checks at the major sights, high prices in the most visited streets and pickpockets in crowded places. Suits first-time and returning visitors alike. Less suited to anyone who wants a quiet, inexpensive city break.'] },
    ],
    choose: ['Check the meeting point and how you will get there.', 'See what the ticket includes and what is extra.', 'Leave travel time between timed visits.', 'Message us if you want help matching a tour to your dates.'],
    faqs: [
      { q: 'What are the best tours in Paris?', a: 'Seine cruises, Eiffel Tower visits, Louvre tours, trips to Versailles and Giverny, walks in Montmartre, food tastings and cabaret evenings are the main choices. The list on this page is ordered by review count.' },
      { q: 'Should I book Paris tours in advance?', a: 'Yes for timed sights, day trips and shows, especially in busy months. Check the date options on each tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: [], related: ['top-rated-tours-in-paris', 'best-eiffel-tower-tours-paris', 'best-louvre-tours-paris', 'best-seine-river-cruises-paris', 'best-versailles-tours-from-paris', 'paris-3-day-itinerary', 'best-time-to-visit-paris'],
  },
  {
    ...P, topRated: true, slug: 'top-rated-tours-in-paris', title: 'Top-Rated Tours in Paris', seoTitle: 'Top-Rated Tours in Paris: Highest-Rated Guided Tours and Experiences',
    description: 'The highest-rated tours in Paris, ranked by traveller rating with a minimum review count: museums, walks, food, classes and the river, with live prices.',
    intro: [
      'These are the best-rated tours in Paris that we offer, ranked by traveller rating. To keep the list meaningful, a tour needs a minimum number of reviews to appear, and transfers, coach trips and open-top bus rides are left out so that the list compares similar experiences.',
      'The ratings come from travellers who took the same tour through another booking platform. GlobeWithLocals is new, so these are not reviews of bookings made with us, and each card says so. Prices are per person and update live.',
    ],
    sections: [
      { h: 'How we rank these tours', p: ['We sort by average rating first and by the number of reviews second, and we require a minimum number of reviews so that a handful of five-star ratings cannot push a tour to the top.'] },
      { h: 'What the ratings do and do not tell you', p: ['A high rating means most travellers were happy with the host, the timing and the organisation. It does not tell you whether the tour suits you. A pastry lesson and a Versailles day can both rate highly and be completely different days. Read the tour page for the duration, the meeting point and what is included.'] },
      { h: 'If your favourite sight is not listed', p: ['Large, busy attractions often score a little lower than small walks and classes because of queues and crowds that no guide controls. Each major sight has its own page with every option we list for it.'] },
    ],
    choose: ['Look at the number of reviews as well as the rating.', 'Match the tour to the kind of day you want, not only to the score.', 'Check the language of the tour.', 'Message us on WhatsApp if you want help choosing a date.'],
    faqs: [
      { q: 'What are the best-rated tours in Paris?', a: 'The list above ranks them by rating with a minimum number of reviews. It updates as the review data changes.' },
      REVIEWS_FAQ,
      { q: 'Are the prices on this page up to date?', a: 'Yes. Prices are per person and are read live from each tour page.' },
    ],
    terms: [], related: ['best-tours-in-paris', 'best-louvre-tours-paris', 'best-food-tours-paris', 'best-cooking-and-pastry-classes-paris', 'paris-3-day-itinerary'],
  },
  {
    ...P, slug: 'best-eiffel-tower-tours-paris', title: 'Best Eiffel Tower Tours', seoTitle: 'Best Eiffel Tower Tours: Guided Visits, Summit Access, Dining and River Combos',
    description: 'Eiffel Tower tours in Paris: guided climbs by lift, second floor and summit tickets, dining on the tower and combined river cruises, and how to choose.',
    intro: [
      'The Eiffel Tower was built for the 1889 World’s Fair and is still the sight many visitors want first. You can look at it for free from the ground, but going up takes a little planning.',
      'The tours below include guided visits, entry tickets with an introduction, meals on the tower and visits paired with a boat ride.',
    ],
    sections: [
      { h: 'Which level to choose', p: ['Visitors can reach the first floor, the second floor and the summit. The second floor is close enough to pick out landmarks clearly, while the summit gives the widest view. Check whether your ticket includes the summit, as not every option does.'] },
      { h: 'Lift or stairs', p: ['Lifts serve the tower and there are also stairs to the lower floors. Read the tour page to see which one your visit uses, particularly if anyone in your group has limited mobility.'] },
      { h: 'Guided visit, ticket or meal', p: ['A guide helps with the entry process and explains the structure and the view. A ticket-based option leaves you free once you are up. A meal on the tower turns the visit into a longer, more relaxed occasion.'] },
      { h: 'Honest pros and cons', p: ['Pros: a view you will remember and a landmark that lives up to its name. Cons: security checks, waits for lifts and wind at height. The summit can close for weather or crowding. Suits most first-time visitors. Less suited to anyone uncomfortable with heights or tight lifts.'] },
    ],
    choose: ['Check which levels are included.', 'Ask what happens if the summit is closed.', 'Allow time for security before your slot.', 'Bring a layer, as it is windier at the top.'],
    faqs: [
      { q: 'Do I need to book Eiffel Tower tickets in advance?', a: 'It is sensible in busy months. Check current ticket types and availability on the official Eiffel Tower website or on the tour page.' },
      { q: 'Is the summit worth it?', a: 'For the widest view, yes. If you dislike heights or waiting, the second floor already gives an excellent panorama.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['eiffel tower top', 'eiffel tower with', 'tower by elevator', 'eiffel tower visit', 'tower climb', 'tower lift', 'second floor', 'second-floor', 'second level', 'summit', 'up the eiffel', 'madame brasserie'], related: ['how-to-visit-the-eiffel-tower', 'best-seine-river-cruises-paris', 'best-louvre-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-louvre-tours-paris', title: 'Best Louvre Tours', seoTitle: 'Best Louvre Tours in Paris: Guided Highlights, Small Groups and Reserved Entry',
    description: 'Louvre tours in Paris: guided highlight visits, small groups, art historians and themed routes, with advice on choosing and what to check.',
    intro: [
      'The Louvre is a former royal palace that became a public museum in 1793. Its collection runs from ancient civilisations to nineteenth-century painting, far more than anyone can see in one visit.',
      'A good tour chooses a route for you. The options below range from short highlight visits to themed walks and combined days.',
    ],
    sections: [
      { h: 'What most tours show', p: ['Highlight routes usually include the Mona Lisa, the Venus de Milo and the Winged Victory of Samothrace, with large French and Italian paintings along the way. Rooms can close or works can move, so a guide may adjust the route on the day.'] },
      { h: 'Group size matters', p: ['The busiest galleries are crowded, and a small group is easier to hear and to move through. Check the maximum group size and whether headsets are provided.'] },
      { h: 'Entry and timing', p: ['Check that museum entry is included, since some options are guiding only. The museum has a weekly closing day, so confirm current opening arrangements on the official website.'] },
      { h: 'Honest pros and cons', p: ['Pros: extraordinary art in a magnificent building, and a guide saves a lot of wandering. Cons: crowds, long walks and many stairs. Suits art and history lovers and first-time visitors. Less suited to anyone who tires quickly in busy indoor spaces.'] },
    ],
    choose: ['Confirm that entry is included.', 'Choose the group size you are comfortable with.', 'Travel light, as large bags may not be allowed.', 'Pick a themed route if you have seen the highlights before.'],
    faqs: [
      { q: 'How long does a Louvre tour take?', a: 'Most highlight tours last two to three hours. You can often stay in the museum afterwards, but check the tour page.' },
      { q: 'Is a guide worth it at the Louvre?', a: 'For a first visit, usually yes. The building is very large and a planned route saves time.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['in the louvre', 'louvre highlights', 'louvre with a', 'louvre master', 'louvre headline', 'louvre after dark', 'guided louvre', 'the islands and the louvre'], related: ['how-to-visit-the-louvre', 'best-orsay-museum-tours-paris', 'best-eiffel-tower-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-seine-river-cruises-paris', title: 'Best Seine River Cruises', seoTitle: 'Best Seine River Cruises in Paris: Sightseeing Boats, Lunch and Dinner Cruises',
    description: 'Seine cruises in Paris: sightseeing boats, evening rides, lunch and dinner cruises, and how to choose a departure point and time of day.',
    intro: [
      'The Seine runs through the centre of Paris, and many of the great monuments face it. A boat shows you the Louvre, the Musée d’Orsay, Notre-Dame and the Eiffel Tower in one easy ride.',
      'The options below include short sightseeing trips, drinks sails, lunch and dinner cruises and tickets combined with other sights.',
    ],
    sections: [
      { h: 'Sightseeing boat or meal cruise', p: ['A sightseeing boat is short and simple, often with recorded or live commentary. A lunch or dinner cruise lasts longer and puts the meal at the centre, with the view as the backdrop.'] },
      { h: 'Day or evening', p: ['By day you see architectural detail clearly. After dark the bridges and monuments are lit, which many travellers prefer. Sunset time changes a lot through the year, so check what your departure time means on your date.'] },
      { h: 'Departure points', p: ['Boats leave from several piers, including some near the Eiffel Tower and others by central bridges. Check the exact pier, since walking between them can take a while.'] },
      { h: 'Honest pros and cons', p: ['Pros: relaxed, scenic and easy for all ages. Cons: open decks are cold in winter, popular departures are busy and high water can change sailings. Suits families, couples and tired feet. Less suited to travellers who want to go inside the monuments.'] },
    ],
    choose: ['Confirm the pier before you set out.', 'Check whether drinks or food are included.', 'For dinner cruises, ask how window seating works.', 'Bring a warm layer for the open deck.'],
    faqs: [
      { q: 'How long is a Seine cruise?', a: 'Sightseeing trips often last about an hour. Lunch and dinner cruises are longer. Check each tour page.' },
      { q: 'Is there a dress code on dinner cruises?', a: 'Many ask for smart casual or smarter. Check the operator’s rules on the tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['on the seine', 'seine s', 'seine dinner', 'afloat', 'boat hour', 'boat trip', 'boat ride', 'cruise', 'the river', 'river ride', 'river dinner', 'river trip'], related: ['best-eiffel-tower-tours-paris', 'best-cabaret-shows-paris', 'best-notre-dame-and-latin-quarter-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-versailles-tours-from-paris', title: 'Best Versailles Tours from Paris', seoTitle: 'Best Versailles Tours from Paris: Palace Guides, Gardens, Trianon and Bike Days',
    description: 'Versailles tours from Paris: guided palace visits, coach and train options, gardens, the Trianon estate and cycling days, and how to choose.',
    intro: [
      'Versailles grew from a royal hunting lodge into the vast palace of Louis XIV, who made it the seat of court and government in 1682. The visit covers the state apartments, the Hall of Mirrors, formal gardens and the Trianon palaces.',
      'The tours below differ mainly in how you get there, how much is guided and how far into the estate you go.',
    ],
    sections: [
      { h: 'Coach, train or bicycle', p: ['A coach is simple, with one meeting point in Paris. A train trip with a guide avoids road traffic but involves more walking. Cycling days cover the park and often include a market picnic.'] },
      { h: 'Palace only or the whole estate', p: ['The palace alone fills a half day. Adding the gardens, the Trianons and the Queen’s Hamlet makes a full day with a lot of walking.'] },
      { h: 'Timing your visit', p: ['The palace has a weekly closing day, and garden fountain shows run only on certain days with their own ticket rules. Check the official Palace of Versailles website for your date.'] },
      { h: 'Honest pros and cons', p: ['Pros: one of the great royal sites of Europe, close to Paris. Cons: crowds inside the palace and long distances outside. Suits history lovers, garden lovers and families with older children. Less suited to travellers with limited mobility unless transport within the estate is arranged.'] },
    ],
    choose: ['Check whether palace entry is included.', 'See how much of the visit is guided.', 'Confirm whether the gardens need a separate ticket on your date.', 'Wear comfortable shoes.'],
    faqs: [
      { q: 'How long do you need at Versailles?', a: 'Half a day for the palace and a short garden walk. A full day for the gardens and the Trianon estate as well.' },
      { q: 'Can I visit Versailles by train?', a: 'Yes. Suburban trains run from Paris to Versailles, followed by a walk to the palace. Check current services with the transport operator.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['versailles', 'royal estate', 'louis xiv', 'sun king'], related: ['best-giverny-day-trips-from-paris', 'best-day-trips-from-paris', 'best-bike-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-giverny-day-trips-from-paris', title: 'Best Giverny Day Trips from Paris', seoTitle: 'Best Giverny Day Trips from Paris: Monet’s House, Gardens and Water Lily Pond',
    description: 'Giverny day trips from Paris: Claude Monet’s house, flower garden and water lily pond by coach, minibus or bicycle, plus combined Versailles days.',
    intro: [
      'Giverny is the Normandy village where Claude Monet lived for more than forty years and painted his water lilies. His house, flower garden and pond are open to visitors for part of the year.',
      'The tours below travel from Paris by coach, minibus or bicycle route, and some combine the village with Versailles.',
    ],
    sections: [
      { h: 'What you will see', p: ['The pink house with its colourful rooms, the flower beds in front of it and the water garden with the Japanese-style bridge. The Impressionism museum in the village is included on some trips.'] },
      { h: 'Season', p: ['The house and gardens close for the colder months. The planting changes from spring through autumn. Check the current season on the official website of the Monet foundation before you plan around it.'] },
      { h: 'Half day or combined with Versailles', p: ['A half-day trip is relaxed and leaves the evening free. Pairing Giverny with Versailles shows two famous sites in one long day, with less time at each.'] },
      { h: 'Honest pros and cons', p: ['Pros: a lovely garden and a close link to paintings you can see in Paris. Cons: narrow paths get busy and the visit depends on the season. Suits art and garden lovers. Less suited to winter visitors.'] },
    ],
    choose: ['Check how much free time you get in the village.', 'Confirm that entry tickets are included.', 'Choose a smaller vehicle if you prefer a small group.', 'Bring a light rain layer.'],
    faqs: [
      { q: 'Can you visit Giverny in half a day from Paris?', a: 'Yes. Many trips are half-day outings. Combined days take longer.' },
      { q: 'Can I go to Giverny on my own?', a: 'Yes. Take a train from Paris Saint-Lazare to Vernon, then continue by local shuttle, taxi or bicycle. Check current timetables with the operators.' },
      REVIEWS_FAQ,
    ],
    terms: ['giverny', "monet's", 'monet country'], related: ['best-versailles-tours-from-paris', 'best-orsay-museum-tours-paris', 'best-day-trips-from-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-montmartre-tours-paris', title: 'Best Montmartre Tours', seoTitle: 'Best Montmartre Tours in Paris: Walking, Food and Story-Led Visits',
    description: 'Montmartre tours in Paris: walks past Sacré-Cœur and the old artists’ streets, food tastings, sung and themed strolls, and how to choose.',
    intro: [
      'Montmartre is the hill in the north of Paris crowned by the white basilica of Sacré-Cœur. Painters made its steep streets famous, and parts of it still feel like a village.',
      'The tours below include history walks, tastings, themed strolls and evenings that continue down into Pigalle.',
    ],
    sections: [
      { h: 'What a walk covers', p: ['Common stops include Sacré-Cœur, Place du Tertre, old windmills, the small vineyard and houses linked to artists. The exact route varies by guide.'] },
      { h: 'Hills and stairs', p: ['The slopes and steps are real. A funicular climbs part of the hill, but expect uneven cobbles and some climbing.'] },
      { h: 'History walk or tasting walk', p: ['A history walk concentrates on artists and local stories. A tasting walk adds cheese, pastries or wine from neighbourhood shops.'] },
      { h: 'Honest pros and cons', p: ['Pros: atmosphere, city views and rich stories. Cons: crowds around the basilica and persistent street sellers near the steps. Suits most walkers. Less suited to anyone who finds hills difficult.'] },
    ],
    choose: ['Check the language and group size.', 'Wear shoes with good grip.', 'Keep valuables close in crowded spots.', 'Choose an evening start if you like the area lit up.'],
    faqs: [
      { q: 'Is Montmartre worth a guided tour?', a: 'Yes if you want the stories. Many of the most interesting corners are easy to miss on your own.' },
      { q: 'How long do Montmartre tours last?', a: 'Most walks take two to three hours. Check the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['montmartre', 'the butte', 'up the hill', 'on the hill', 'sacré', 'pigalle'], related: ['best-food-tours-paris', 'best-cabaret-shows-paris', 'best-notre-dame-and-latin-quarter-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-food-tours-paris', title: 'Best Food Tours in Paris', seoTitle: 'Best Food Tours in Paris: Cheese, Wine, Pastry and Market Walks',
    description: 'Food tours in Paris: cheese and wine tastings, market visits, pastry and chocolate walks in the Marais, Montmartre and Saint-Germain.',
    intro: [
      'Eating is one of the best ways to understand a Paris neighbourhood. A food tour takes you into bakeries, cheese shops, chocolatiers and wine cellars with someone who can explain what you are tasting.',
      'The tours below include walks, seated tastings and market mornings.',
    ],
    sections: [
      { h: 'Choose a neighbourhood', p: ['The Marais, Montmartre, Saint-Germain, the Latin Quarter and the Aligre market area each offer a different mix. Pick the one you also want to see.'] },
      { h: 'Walk or seated tasting', p: ['A walking tour makes several stops. A cellar tasting stays in one place and goes deeper into wine and cheese.'] },
      { h: 'Dietary needs', p: ['Dairy, wheat and cured meat feature heavily. Tell the operator about allergies or dietary limits before booking so they can say what is possible.'] },
      { h: 'Honest pros and cons', p: ['Pros: delicious, social and a good way to find shops to return to. Cons: portions can add up to a meal or fall short of one, and many shops close on certain days. Suits curious eaters. Less suited to very strict diets.'] },
    ],
    choose: ['Check how many stops and tastings are included.', 'See whether wine is part of the tour.', 'Ask about dietary options.', 'Plan a light meal beforehand or after, not both.'],
    faqs: [
      { q: 'Do food tours in Paris include a full meal?', a: 'It varies. Some tastings add up to lunch and others are lighter. Check the inclusions.' },
      { q: 'Can children join?', a: 'Many walks welcome them, but wine tastings have age rules. Check the tour page.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['tasting', 'taste', 'cheese', 'food', 'chocolat', 'crêpe', 'bites', 'sweet tooth', 'sweet-tooth', 'sweet side', 'pastry lover', 'breakfast'], related: ['best-cooking-and-pastry-classes-paris', 'best-montmartre-tours-paris', 'best-notre-dame-and-latin-quarter-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-cooking-and-pastry-classes-paris', title: 'Best Cooking and Pastry Classes in Paris', seoTitle: 'Best Cooking and Pastry Classes in Paris: Macarons, Croissants and French Lunch',
    description: 'Cooking and pastry classes in Paris: macarons, croissants, baguettes, classic desserts and market-to-table French lunches, and how to choose.',
    intro: [
      'A class turns something you admire in a Paris shop window into a skill you can take home. Macarons, croissants, baguettes and choux are favourite subjects.',
      'The tours below include baking lessons, chocolate workshops and cooking sessions that end with a French meal.',
    ],
    sections: [
      { h: 'Pastry or cooking', p: ['Pastry classes focus on technique and precision, and you usually take your bakes with you. Cooking classes build a menu and end at the table.'] },
      { h: 'Time needed', p: ['Short workshops fit into an afternoon. Croissant dough and market-to-table lessons take longer. Check the duration before pairing a class with a timed visit.'] },
      { h: 'Language and setting', p: ['Classes run in bakeries, studios and teaching kitchens. Check the teaching language and the group size.'] },
      { h: 'Honest pros and cons', p: ['Pros: hands-on, sociable and a good plan for a rainy day. Cons: several hours indoors and mostly standing. Suits food lovers and many families. Less suited to travellers with only a day or two of sightseeing.'] },
    ],
    choose: ['Check what you make and what you take home.', 'Look at the group size.', 'Ask about allergies, especially nuts for macarons.', 'Confirm the minimum age.'],
    faqs: [
      { q: 'Do I need baking experience?', a: 'No. Most classes are designed for beginners.' },
      { q: 'Can children take part?', a: 'Often yes. Check the age guidance on the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['macaron lesson', 'macaron class', 'french macarons', 'own macarons', 'baking', 'baguette and', 'butter', 'bake three', 'cookery', 'you cook', 'kitchen session', 'bar-making'], related: ['best-food-tours-paris', 'best-notre-dame-and-latin-quarter-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-notre-dame-and-latin-quarter-tours-paris', title: 'Best Notre-Dame and Latin Quarter Walks', seoTitle: 'Best Notre-Dame and Latin Quarter Walking Tours in Paris',
    description: 'Walks around Notre-Dame, the Île de la Cité and the Latin Quarter: cathedral history and restoration, Left Bank streets and how to choose.',
    intro: [
      'Notre-Dame stands on the Île de la Cité, the island where Paris began. The cathedral was badly damaged by fire in April 2019 and reopened in December 2024 after restoration.',
      'Across the river, the Latin Quarter is the old university district. The tours below cover both, along with tastings and classes in the same streets.',
    ],
    sections: [
      { h: 'Outside story or interior visit', p: ['Some walks explain the cathedral from outside and leave you to go in afterwards. Others include time inside. Read the description to see which one you are booking.'] },
      { h: 'Visiting the cathedral', p: ['Entry arrangements, waiting times and rules for guided groups can change, especially around services. Check the official Notre-Dame website for your date.'] },
      { h: 'The Latin Quarter', p: ['Expect narrow lanes, the Sorbonne and the Panthéon area, bookshops and cafes. Some island walks also take in Sainte-Chapelle or the Conciergerie.'] },
      { h: 'Honest pros and cons', p: ['Pros: centuries of history in a compact, walkable area. Cons: crowds near the cathedral and touristy restaurants in some lanes. Suits first-time visitors and history lovers. Less suited to anyone who dislikes cobbles and crowds.'] },
    ],
    choose: ['Check whether interiors are included.', 'Dress respectfully for religious buildings.', 'Allow time for security lines.', 'Wear comfortable shoes.'],
    faqs: [
      { q: 'Is Notre-Dame open again?', a: 'Yes. It reopened in December 2024 after restoration. Check current visiting arrangements on the official website.' },
      { q: 'How long is a Latin Quarter walk?', a: 'Most take two to three hours. Check the tour page.' },
      REVIEWS_FAQ,
    ],
    terms: ['notre-dame', 'latin quarter', 'île de la cité', 'university quarter', 'philosophers', 'panthéon'], related: ['best-seine-river-cruises-paris', 'best-food-tours-paris', 'best-montmartre-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-orsay-museum-tours-paris', title: 'Best Musée d’Orsay Tours', seoTitle: 'Best Musée d’Orsay Tours: Impressionists, Guided Highlights and Rodin',
    description: 'Musée d’Orsay tours in Paris: guided Impressionist highlights, combined tickets with the Rodin Museum and related art visits.',
    intro: [
      'The Musée d’Orsay occupies a former railway station on the Left Bank, built around 1900 and opened as a museum in 1986. It is known above all for Impressionist and Post-Impressionist painting.',
      'This page lists Orsay visits along with related options featuring Rodin and Monet’s Water Lilies.',
    ],
    sections: [
      { h: 'What to see', p: ['Works by Monet, Renoir, Degas, Cézanne and Van Gogh draw most visitors, and the building with its great clock is part of the pleasure. Loans and rehanging can change what is on the walls.'] },
      { h: 'Guided or independent', p: ['A guide or art historian explains how the painters broke with academic taste. Visiting alone is manageable because the museum is more compact than the Louvre.'] },
      { h: 'Pair it well', p: ['The Rodin Museum is within walking distance. The large Water Lilies panels are in a different museum, the Orangerie, across the river.'] },
      { h: 'Honest pros and cons', p: ['Pros: superb paintings at a manageable size. Cons: the most famous galleries get crowded. Suits anyone who enjoys nineteenth-century art. Less suited to travellers looking for ancient or Renaissance works.'] },
    ],
    choose: ['Check that entry is included.', 'Look at the group size.', 'Confirm the weekly closing day on the official website.', 'Leave time to see the clock windows.'],
    faqs: [
      { q: 'How long do you need at the Orsay?', a: 'Two to three hours covers the highlights for most visitors.' },
      { q: 'Orsay or Louvre first?', a: 'Choose the Orsay for Impressionism and a shorter visit, the Louvre for older art and sheer scale.' },
      REVIEWS_FAQ,
    ],
    terms: ['orsay', 'rodin', 'water lilies'], related: ['best-louvre-tours-paris', 'best-giverny-day-trips-from-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-bike-tours-paris', title: 'Best Bike Tours in Paris', seoTitle: 'Best Bike Tours in Paris: City Rides, E-Bikes, Night Cycles and Versailles',
    description: 'Bike tours in Paris: guided city rides, e-bikes, evening cycles, family tours and cycling days to Versailles and Giverny, and how to choose.',
    intro: [
      'A bicycle covers far more of Paris than walking and still lets you stop where you like. Guided rides link the big monuments with quieter streets.',
      'The tours below include city overviews, night rides, e-bike routes and cycling days outside the centre.',
    ],
    sections: [
      { h: 'Pedal or electric', p: ['An electric bike helps with longer distances and gentle climbs. A standard bike is fine for most central routes.'] },
      { h: 'Day or night', p: ['Daytime rides are best for orientation. Evening rides show the monuments lit up with a different mood.'] },
      { h: 'Traffic and confidence', p: ['Paris has many bike lanes, but junctions can be busy. You should be comfortable riding and stopping in a city. Check minimum age and height for children.'] },
      { h: 'Honest pros and cons', p: ['Pros: fun, efficient and a great first-day overview. Cons: weather, traffic and cobbles. Suits confident riders and active families. Less suited to nervous cyclists.'] },
    ],
    choose: ['Check the distance and duration.', 'Ask whether helmets are provided.', 'Confirm age and height limits.', 'Dress for the weather.'],
    faqs: [
      { q: 'Is cycling in Paris safe?', a: 'Guided groups use sensible routes, but you need to be confident in traffic. Ask the operator if unsure.' },
      { q: 'What if it rains?', a: 'Policies differ. Check the tour page or message us.' },
      REVIEWS_FAQ,
    ],
    terms: ['by bike', 'e-bike', 'electric bike', 'bicycle', 'cycl', 'pedal', 'saddle', 'two wheels', 'little riders'], related: ['best-versailles-tours-from-paris', 'best-tours-in-paris', 'getting-around-paris-guide'],
  },
  {
    ...P, slug: 'best-cabaret-shows-paris', title: 'Best Cabaret Shows in Paris', seoTitle: 'Best Cabaret Shows in Paris: Moulin Rouge, Crazy Horse, Paradis Latin and More',
    description: 'Cabaret shows in Paris: Moulin Rouge, Crazy Horse, Paradis Latin, smaller revues and drag cabaret, with dinner or drinks options.',
    intro: [
      'Cabaret is a long Paris tradition, from the feathers and cancan of the Moulin Rouge, which opened in 1889, to intimate revues and drag nights.',
      'The tours below include show tickets and evenings with dinner, drinks or transport.',
    ],
    sections: [
      { h: 'Which style', p: ['Large revues offer big casts and costumes. Crazy Horse is known for its precise, lighting-led choreography. Smaller rooms feel closer and more playful.'] },
      { h: 'Show only or with dinner', p: ['Dinner packages make a full evening and cost more. A show with drinks leaves you free to eat elsewhere.'] },
      { h: 'Dress code and age rules', p: ['Venues usually expect smart dress and set their own age limits, and some performances include partial nudity. Check the rules on the tour page before booking.'] },
      { h: 'Honest pros and cons', p: ['Pros: a lively and very Parisian night out. Cons: seating can be close together, late finishes and extras may cost more. Suits couples and groups of adults. Check suitability before bringing children.'] },
    ],
    choose: ['Check what drinks or dinner are included.', 'Read the dress code.', 'Confirm the age limit.', 'Plan how you will get back at night.'],
    faqs: [
      { q: 'Do I need to dress up for a cabaret?', a: 'Smart dress is usually expected. Check the venue rules on the tour page.' },
      { q: 'Can I choose my seat?', a: 'Seating is often assigned by the venue. Ask us if it matters to you.' },
      REVIEWS_FAQ,
      WA_FAQ,
    ],
    terms: ['moulin rouge', 'crazy horse', 'paradis latin', 'nouvelle eve', 'drag cabaret'], related: ['best-seine-river-cruises-paris', 'best-montmartre-tours-paris', 'best-tours-in-paris'],
  },
  {
    ...P, slug: 'best-day-trips-from-paris', title: 'Best Day Trips from Paris', seoTitle: 'Best Day Trips from Paris: Versailles, Giverny, Fontainebleau and More',
    description: 'Day trips from Paris: Versailles, Monet’s Giverny, the châteaux of Fontainebleau and Vaux-le-Vicomte, Auvers-sur-Oise and Disneyland Paris.',
    intro: [
      'Royal palaces, painters’ villages and a theme park are all within reach of central Paris. A day outside the city is a good change of pace after museums.',
      'The tours below range from half-day outings to full days.',
    ],
    sections: [
      { h: 'Palaces and châteaux', p: ['Versailles is the best known. Fontainebleau and Vaux-le-Vicomte offer grand interiors and gardens, usually with a calmer feel.'] },
      { h: 'Painters’ villages', p: ['Giverny is the place for Monet. Auvers-sur-Oise is where Van Gogh spent the final weeks of his life and painted many of its views.'] },
      { h: 'Family days', p: ['Disneyland Paris is east of the city and takes a full day. Thoiry, to the west, combines a château with a wildlife park.'] },
      { h: 'Honest pros and cons', p: ['Pros: great variety close to the city. Cons: travel time, traffic and seasonal openings. Suits stays of four days or more. Less suited to very short visits.'] },
    ],
    choose: ['Compare time on site with time on the road.', 'See which entry tickets are included.', 'Check the meeting point and return time.', 'Confirm seasonal opening on official websites.'],
    faqs: [
      { q: 'What is the most popular day trip from Paris?', a: 'Versailles is the classic choice, with Giverny a favourite for art and garden lovers.' },
      { q: 'Can I do two sites in one day?', a: 'Some tours combine them, such as Giverny and Versailles. Expect a long day.' },
      REVIEWS_FAQ,
    ],
    terms: ['versailles', 'giverny', 'fontainebleau', 'vaux-le-vicomte', 'auvers', 'disneyland', 'thoiry', 'la vallée', 'day out', 'day trip', 'from paris', 'royal estate'], related: ['best-versailles-tours-from-paris', 'best-giverny-day-trips-from-paris', 'best-tours-in-paris'],
  },
  {
    ...G, slug: 'how-to-visit-the-eiffel-tower', title: 'How to Visit the Eiffel Tower', seoTitle: 'How to Visit the Eiffel Tower: Tickets, Levels, Timing and What to Expect',
    description: 'How to visit the Eiffel Tower: choosing a level, lift or stairs, booking, security, the best time of day and how to get there.',
    intro: [
      'A little planning makes the visit much smoother. Decide how high you want to go, how you want to get up and what time of day appeals.',
      'Check current prices, opening times and rules on the official Eiffel Tower website.',
    ],
    sections: [
      { h: 'Choose your level', p: ['The first floor has exhibits and room to stroll, the second floor has a clear view of the city and the summit goes highest. Reaching the summit means a further lift from the second floor.'] },
      { h: 'Booking', p: ['Tickets are sold on the official website and on site, and guided options are sold by tour operators. Check what each ticket covers before you pay.'] },
      { h: 'Security and bags', p: ['Expect security checks before entry. Large luggage is not suitable, so leave it at your accommodation and check the current list of banned items.'] },
      { h: 'When to go', p: ['Early and late visits are often calmer than the middle of the day. Dusk lets you see the city in daylight and lit up, though many others have the same idea.'] },
      { h: 'Getting there', p: ['Metro stations and an RER stop are within walking distance. Beware of street games and petition collectors around the base.'] },
    ],
    choose: ['Pick your level before booking.', 'Arrive ahead of your time slot.', 'Dress for wind.', 'Use official or clearly identified sellers only.'],
    faqs: [
      { q: 'Can you walk up the Eiffel Tower?', a: 'Stairs are available to the lower floors. The summit is reached by lift. Check current access on the official website.' },
      { q: 'How long does a visit take?', a: 'Allow two to three hours including security and waits.' },
    ],
    terms: ['eiffel tower top', 'eiffel tower with', 'tower by elevator', 'eiffel tower visit', 'tower climb', 'tower lift', 'second floor', 'second-floor', 'second level', 'summit', 'up the eiffel', 'madame brasserie'], related: ['best-eiffel-tower-tours-paris', 'best-seine-river-cruises-paris', 'paris-3-day-itinerary'],
  },
  {
    ...G, slug: 'how-to-visit-the-louvre', title: 'How to Visit the Louvre', seoTitle: 'How to Visit the Louvre: Tickets, Entrances, Route Planning and Tips',
    description: 'How to visit the Louvre: booking a time slot, entrances, planning a route through the wings, what to bring and when to go.',
    intro: [
      'The Louvre is too large to see in a day, so the secret is to choose. Pick a few works or one collection and let the rest be a bonus.',
      'Check current ticket types, prices, opening days and late openings on the official Louvre website.',
    ],
    sections: [
      { h: 'Book a time', p: ['Reserve a time slot in advance where possible. Guided tours often include entry, but confirm this before booking.'] },
      { h: 'Entrances', p: ['The glass pyramid is the best-known entrance, and there is also access through the Carrousel shopping area. Open entrances can change, so check before you go.'] },
      { h: 'Plan a route', p: ['The museum is arranged in three wings: Denon, Sully and Richelieu. The Mona Lisa is in Denon. Take a floor plan so you do not cross the building twice.'] },
      { h: 'What to bring', p: ['Wear comfortable shoes and carry a small bag. Check the current rules on photography, bags and food.'] },
      { h: 'When to go', p: ['Arriving early or using a late opening can mean a calmer visit. School holidays and rainy days are usually busier.'] },
    ],
    choose: ['Choose your priorities in advance.', 'Check the weekly closing day.', 'Take breaks.', 'Watch your belongings in crowded rooms.'],
    faqs: [
      { q: 'How long should I spend at the Louvre?', a: 'Three hours is a comfortable first visit. Art lovers can easily spend a full day.' },
      { q: 'Where is the Mona Lisa?', a: 'It has been displayed in the Denon wing. Displays can move, so follow the current signs or ask staff.' },
    ],
    terms: ['in the louvre', 'louvre highlights', 'louvre with a', 'louvre master', 'louvre headline', 'louvre after dark', 'guided louvre', 'the islands and the louvre'], related: ['best-louvre-tours-paris', 'best-orsay-museum-tours-paris', 'paris-3-day-itinerary'],
  },
  {
    ...G, slug: 'paris-3-day-itinerary', title: 'Paris 3-Day Itinerary', seoTitle: 'Paris 3-Day Itinerary: Eiffel Tower, Louvre, Montmartre and Versailles',
    description: 'A three-day plan for Paris: islands and the Louvre, the Eiffel Tower and Orsay, then Montmartre or Versailles, with a river cruise.',
    intro: [
      'Three days gives you a satisfying first look at Paris. This plan groups nearby sights to cut down on travel.',
      'Check closing days before you fix the order, because major museums and Versailles do not open every day.',
    ],
    sections: [
      { h: 'Day 1: islands, Louvre and Marais', p: ['Start at Notre-Dame on the Île de la Cité, then cross to the Louvre. Finish with an evening walk and dinner in the Marais.'] },
      { h: 'Day 2: Orsay, Eiffel Tower and the river', p: ['Spend the morning at the Musée d’Orsay, move on to the Eiffel Tower in the afternoon and take a Seine cruise at dusk.'] },
      { h: 'Day 3: Montmartre or Versailles', p: ['Choose Montmartre and an evening cabaret to stay in the city, or give the day to Versailles for the palace and gardens.'] },
      { h: 'If you have a fourth day', p: ['Add Giverny in season, a pastry class or a food walk in Saint-Germain.'] },
    ],
    choose: ['Fix timed tickets first.', 'Group sights by area.', 'Leave one meal unplanned.', 'Pack comfortable shoes.'],
    faqs: [
      { q: 'Is three days enough for Paris?', a: 'Enough for the highlights. A fourth or fifth day lets you slow down and add a day trip.' },
      { q: 'Can I fit Versailles into three days?', a: 'Yes, by giving it one day and trimming something in the city.' },
    ],
    terms: ['eiffel', 'louvre', 'seine', 'versailles', 'montmartre', 'orsay', 'notre-dame', 'marais'], related: ['best-tours-in-paris', 'best-time-to-visit-paris', 'where-to-stay-in-paris', 'getting-around-paris-guide'],
  },
  {
    ...G, slug: 'best-time-to-visit-paris', title: 'Best Time to Visit Paris', seoTitle: 'Best Time to Visit Paris: Seasons, Weather, Crowds and Closures',
    description: 'When to visit Paris: what each season is like, how crowds and August closures affect plans, and when day trip gardens are open.',
    intro: [
      'Paris works all year, but the season changes what a day feels like. Gardens, boat decks and cycling favour mild weather, while museums and cabaret do not mind the rain.',
      'Check the forecast close to your dates.',
    ],
    sections: [
      { h: 'Spring and early autumn', p: ['April to June and September to October are popular for mild days and long walks. They are also busy, so plan timed visits.'] },
      { h: 'Summer', p: ['Long evenings are a pleasure, but heatwaves happen. In August some small shops and restaurants close for holidays.'] },
      { h: 'Winter', p: ['Days are short, cold and often grey. Museum visits can be calmer outside the holidays, and December brings lights and festive cruises.'] },
      { h: 'Things that move with the calendar', p: ['Monet’s garden at Giverny is seasonal, Versailles fountain shows run on set dates and major events can affect access or hotel demand. Check official sources.'] },
    ],
    choose: ['Match outdoor plans to the season.', 'Carry a rain layer all year.', 'Check holiday closures.', 'Plan museums for the wettest day.'],
    faqs: [
      { q: 'What is the best month to visit Paris?', a: 'May, June and September are favourites for many travellers, with mild weather and long days.' },
      { q: 'Is Paris worth visiting in winter?', a: 'Yes. Museums, food and shows are excellent, and the holiday lights are a bonus.' },
    ],
    terms: [], related: ['paris-3-day-itinerary', 'best-tours-in-paris', 'where-to-stay-in-paris'],
  },
  {
    ...G, slug: 'where-to-stay-in-paris', title: 'Where to Stay in Paris', seoTitle: 'Where to Stay in Paris: Best Areas for Sightseeing, Food and Transport',
    description: 'Where to stay in Paris: the Louvre area, the Marais, Saint-Germain, the Latin Quarter, near the Eiffel Tower, Opéra and Montmartre.',
    intro: [
      'Paris is divided into numbered districts called arrondissements, which spiral out from the centre. A good base is one near a Metro station that suits how you like to spend your evenings.',
      'Check current hotel details yourself, as we do not sell rooms.',
    ],
    sections: [
      { h: 'Louvre and the Marais', p: ['Central and walkable. The Louvre side is handy for sights, while the Marais has old streets, shops and lively dining.'] },
      { h: 'Saint-Germain and the Latin Quarter', p: ['Classic Left Bank areas with cafes and bookshops. Saint-Germain feels polished and the Latin Quarter more studenty.'] },
      { h: 'Near the Eiffel Tower', p: ['Mostly residential and calm, good for families who want tower views, though farther from some nightlife.'] },
      { h: 'Opéra and Montmartre', p: ['Opéra is well connected and close to the big department stores. Montmartre has village charm but hills and stairs, so check the exact street.'] },
    ],
    choose: ['Check the walk to the nearest station.', 'Ask about a lift if you have heavy bags.', 'Check air conditioning in summer.', 'Read recent reviews.'],
    faqs: [
      { q: 'What is the best area for a first visit?', a: 'The Marais, Saint-Germain or the Louvre area put you close to many sights.' },
      { q: 'Should I stay outside the centre to save money?', a: 'It can work if you are close to a Metro or RER station. Compare travel time with the saving.' },
    ],
    terms: [], related: ['getting-around-paris-guide', 'paris-3-day-itinerary', 'best-tours-in-paris'],
  },
  {
    ...G, slug: 'getting-around-paris-guide', title: 'Getting Around Paris', seoTitle: 'Getting Around Paris: Metro, RER, Buses, Bikes, Boats and Airport Links',
    description: 'How to get around Paris: the Metro and RER, buses, walking, shared bikes, taxis, airport connections and safety tips.',
    intro: [
      'Central Paris is very walkable, and the Metro covers what your feet cannot. Suburban RER trains reach the airports and places such as Versailles.',
      'Ticket types and fares change, so check them with the official Paris public transport operator.',
    ],
    sections: [
      { h: 'Metro and RER', p: ['The Metro is dense and frequent. The RER crosses the region with fewer central stops. Keep your ticket or pass until you leave the system.'] },
      { h: 'Buses, bikes and walking', p: ['Buses are slower but scenic. The public bike share scheme is useful for short hops, and many central sights are a pleasant walk apart.'] },
      { h: 'From the airports', p: ['Charles de Gaulle is served by the RER B line, and Orly has a Metro link on line 14. Check for works or disruption before you travel.'] },
      { h: 'Taxis and safety', p: ['Use official taxis or reputable ride apps and ignore drivers who approach you in arrivals. Watch for pickpockets on busy lines and near major sights.'] },
    ],
    choose: ['Plan the route before leaving.', 'Allow time for stairs and changes.', 'Keep bags closed and in front of you.', 'Check strike or works notices.'],
    faqs: [
      { q: 'Do I need a car in Paris?', a: 'No. Parking and traffic make a car more trouble than help for sightseeing.' },
      { q: 'Is the Metro accessible?', a: 'Many stations have stairs and no lift. Check accessibility information from the transport operator.' },
    ],
    terms: [], related: ['where-to-stay-in-paris', 'paris-3-day-itinerary', 'how-to-visit-the-eiffel-tower'],
  },
];
