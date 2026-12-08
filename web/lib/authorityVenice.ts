// Venice authority pages: "best tours" rankings plus information guides. Same model as Rome and Florence
// (authority.ts / authorityFlorence.ts): practical, checkable information paired with a live list of our
// own tours matching `terms`. No prices, ratings, review counts, opening hours or fee amounts are
// hardcoded here: those come from the API or from the official sources named in the text.

import type { AuthorityPage } from './authority';

const V = { country: 'italy', city: 'venice' };
const G = { ...V, guide: true };

const REVIEWS_FAQ = { q: 'Are the reviews on these tours from GlobeWithLocals customers?', a: 'No. GlobeWithLocals is new. Where a tour shows reviews, they are guest reviews of this same tour from another booking platform, and each page says so. Reviews from guests who book with us are added as they come in.' };
const WA_FAQ = { q: 'Can I talk to someone before booking?', a: 'Yes. Message us on WhatsApp and we will help you choose a tour and a date.' };

export const VENICE_PAGES: AuthorityPage[] = [
  {
    ...V, slug: 'best-tours-in-venice', title: 'Best Tours in Venice', seoTitle: 'Best Tours in Venice: Top-Reviewed Guided Tours, Tickets and Day Trips',
    description: 'How to pick the best tours in Venice: St Mark\'s Basilica and the Doge\'s Palace, gondola rides, Murano and Burano, food walks and evening experiences from local operators.',
    intro: [
      'Venice has no roads and no cars, so the city is explored on foot and by water. That is part of the charm, and also the reason a good guide matters: the lanes twist, the signs are sparse and the most rewarding corners are away from the main routes.',
      'This page ranks the tours on GlobeWithLocals by how many travellers have reviewed them on another booking platform, then explains how to choose between them. Every tour below is run by a local operator who confirms your date before you pay in full.',
    ],
    sections: [
      { h: 'What to book first in Venice', p: ['Book the Doge\'s Palace and St Mark\'s Basilica first. Both are busy through the middle of the day, and a guided visit explains the art and the politics behind them far better than reading signs. Gondola rides, food walks and island trips are easier to fit around them.'] },
      { h: 'Guided tour, ticket only, or private', p: ['A small-group guided visit gives you an expert and a fixed start time. A ticket-only option suits travellers who prefer their own pace. A private tour costs more per person for a small party but lets you set the route, which suits families and anyone with specific interests.'] },
      { h: 'How many days in Venice', p: ['One full day covers St Mark\'s Square, the Basilica, the Doge\'s Palace and a gondola ride. Two days add the Rialto, Dorsoduro and a half day on Murano and Burano. With three or more, add a quiet neighbourhood walk and a day trip to Padua, Verona or the Prosecco hills.'] },
      { h: 'Honest pros and cons', p: ['Pros: a one-of-a-kind city, compact enough to see a lot on foot, with a strong food and art culture. Cons: the area around St Mark\'s and the Rialto is very crowded in high season, and prices are higher than elsewhere in Italy. Suits first-time visitors and anyone who likes history and photography. Less suited to travellers who dislike crowds or many steps and bridges, who should pick early slots or the quieter months.'] },
    ],
    choose: ['Check the duration against your day, not just the highlights list.', 'Look at what the entry ticket includes and what is extra.', 'Prefer a stated meeting point and group size.', 'Message us if you want help matching a tour to your dates.'],
    faqs: [
      { q: 'What are the best tours in Venice?', a: 'The most booked are guided visits to St Mark\'s Basilica and the Doge\'s Palace, gondola rides on the Grand Canal, food and wine walks, and boat trips to Murano and Burano. The list on this page is ordered by review count.' },
      { q: 'Should I book Venice tours in advance?', a: 'Yes for the Doge\'s Palace, the Basilica and sunset gondola rides, which are busiest in the main season. Walking and food tours are more flexible.' },
      REVIEWS_FAQ, WA_FAQ,
    ],
    terms: [], related: ['top-rated-tours-in-venice', 'best-doges-palace-tours-venice', 'best-st-marks-basilica-tours-venice', 'best-gondola-rides-venice', 'best-murano-burano-tours-venice', 'venice-3-day-itinerary', 'best-time-to-visit-venice'],
  },
  {
    ...V, topRated: true, slug: 'top-rated-tours-in-venice', title: 'Top-Rated Tours in Venice',
    seoTitle: 'Top-Rated Tours in Venice: Highest-Rated Guided Tours and Tickets',
    description: 'The highest-rated tours in Venice, ranked by traveller rating with a minimum review count: St Mark\'s, the Doge\'s Palace, gondolas, food, islands and more, with live prices.',
    intro: [
      'These are the best-rated tours in Venice that we offer, ranked by traveller rating. To keep the list meaningful, a tour needs a minimum number of reviews to appear, and transfers and shuttles are left out because they are rated on a different basis.',
      'The ratings come from travellers who took the same tour through another booking platform. GlobeWithLocals is new, so these are not reviews of bookings made with us, and each card says so. Prices are per person and update live.',
    ],
    sections: [
      { h: 'How we rank these tours', p: ['We sort by average rating first and by the number of reviews second, and we require a minimum number of reviews so that a handful of five-star ratings cannot push a tour to the top.'] },
      { h: 'What the ratings do and do not tell you', p: ['A high rating means most travellers were happy with the guide, the timing and the organisation. It does not tell you whether the tour suits you. A food walk and a palace visit can both rate highly and be completely different days. Read the tour page for the duration, the meeting point and what is included.'] },
      { h: 'If you only book two things in Venice', p: ['The Doge\'s Palace with St Mark\'s Basilica is the one visit most worth booking ahead, and a gondola or a boat trip to the islands is the one thing that makes the water part of the experience. Add a food walk if you have a second day.'] },
    ],
    choose: ['Look at the number of reviews as well as the rating.', 'Match the tour to the kind of day you want, not only to the score.', 'Check what the entry ticket includes and the group size.', 'Message us on WhatsApp if you want help choosing a date.'],
    faqs: [
      { q: 'What are the best-rated tours in Venice?', a: 'The page above ranks them by rating with a minimum number of reviews. Palace and basilica visits, food experiences and island trips are consistently among the highest rated.' },
      REVIEWS_FAQ,
      { q: 'Are the prices on this page up to date?', a: 'Yes. Prices are per person and are read live from each tour page.' },
    ],
    terms: [], related: ['best-tours-in-venice', 'best-doges-palace-tours-venice', 'best-gondola-rides-venice', 'best-venice-food-tours-and-cooking-classes', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-doges-palace-tours-venice', title: 'Best Doge\'s Palace Tours in Venice', seoTitle: 'Best Doge\'s Palace Tours in Venice: Guided Visits, Secret Itineraries and Tickets',
    description: 'Doge\'s Palace tours in Venice: guided visits, entry tickets, the Bridge of Sighs and the prisons, and the secret rooms that some tours open.',
    intro: [
      'For centuries the Doge\'s Palace was both the home of the ruler of the Venetian Republic and the seat of its government and courts. It sits beside St Mark\'s Basilica on the lagoon, and its rooms hold some of the largest paintings in Europe.',
      'Tours range from an entry ticket with an audio guide to small-group visits led by a licensed guide, and some routes include rooms that the standard visit does not.',
    ],
    sections: [
      { h: 'What you see', p: ['The route covers the Golden Staircase, the grand council chamber, the armoury and the state rooms. A separate section crosses the Bridge of Sighs to the old prisons. Which parts are open can change, so read the tour page for what is included.'] },
      { h: 'Why a guide helps', p: ['The palace is as much a story of power as of art. A guide explains who sat where, how the republic was governed and why the building looks the way it does, which turns a series of large rooms into something you can follow.'] },
      { h: 'Combining with St Mark\'s', p: ['The palace and the Basilica are next to each other, and several tours combine them. If you have only one morning, a combined visit is the most efficient way to see both.'] },
      { h: 'Honest pros and cons', p: ['Pros: a remarkable building with a clear story, and a guide makes it easier. Cons: the main rooms are crowded in the middle of the day and the visit involves a lot of walking and stairs. Suits history and art lovers. Less suited to travellers with limited mobility or very young children.'] },
    ],
    choose: ['Check whether the tour includes the palace entry ticket or only the guide.', 'See whether the prisons and the Bridge of Sighs are included.', 'Prefer an early slot in summer.', 'Confirm the meeting point near St Mark\'s Square.'],
    faqs: [
      { q: 'How long does a Doge\'s Palace tour take?', a: 'Guided visits usually last between one and two hours. The tour page shows the duration of each option.' },
      { q: 'Is the Doge\'s Palace worth visiting?', a: 'For most visitors, yes. See our honest answer in the guide linked below.' },
      { q: 'Do I need to book the Doge\'s Palace in advance?', a: 'It is wise in busy months, because popular times are busy. Booking a time slot also saves time at the entrance.' },
    ],
    terms: ['doge', 'ducal', 'palazzo ducale', 'bridge of sighs', 'secret itinerar', 'prisons'], related: ['best-st-marks-basilica-tours-venice', 'is-the-doges-palace-worth-it', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-st-marks-basilica-tours-venice', title: 'Best St Mark\'s Basilica Tours in Venice', seoTitle: 'Best St Mark\'s Basilica Tours in Venice: Guided Visits, Gold Mosaics and Tickets',
    description: 'St Mark\'s Basilica tours in Venice: guided visits to the gold mosaics, the Pala d\'Oro and the terrace, with tickets and combined routes.',
    intro: [
      'St Mark\'s Basilica is the church of the Venetian Republic, and its domes and walls are covered with gold mosaics laid down over several centuries. It stands on St Mark\'s Square, next to the Doge\'s Palace.',
      'Most tours combine the Basilica with a walk around the square or with the palace. A guide is useful here because the mosaics tell stories that are hard to read without context.',
    ],
    sections: [
      { h: 'What to look for', p: ['The mosaics above you, the floor with its coloured patterns, the Pala d\'Oro altarpiece and the horses on the terrace gallery are the highlights. Some of these areas are ticketed separately, so check what the tour page includes.'] },
      { h: 'Dress and rules', p: ['It is a working church, so shoulders and knees should be covered, and large bags are not allowed inside and must be left at the designated place nearby. Photography rules apply, so follow the signs and your guide.'] },
      { h: 'Honest pros and cons', p: ['Pros: a unique interior and a clear history lesson. Cons: queues are long without a booked time and the interior is dim and crowded. Suits anyone interested in history and art. Less suited to travellers with very little time who would rather spend it on the water.'] },
    ],
    choose: ['Check whether entry to the Basilica is included.', 'See whether the Pala d\'Oro or the terrace is included.', 'Wear covered shoulders and knees.', 'Pick an early or late slot to avoid the busiest hours.'],
    faqs: [
      { q: 'How long should I allow for St Mark\'s Basilica?', a: 'A guided visit is usually around an hour. Allow longer if you add the terrace or the museum.' },
      { q: 'Is St Mark\'s Basilica free to enter?', a: 'Entry rules and fees change, so check the tour page or the official basilica website for current details. A booked time slot saves queuing.' },
      { q: 'What should I wear to St Mark\'s Basilica?', a: 'Cover your shoulders and knees. It is a working church and staff can refuse entry.' },
    ],
    terms: ['basilica', 'st mark', 'st. mark', 'san marco', 'mosaic', 'pala d'], related: ['best-doges-palace-tours-venice', 'is-st-marks-basilica-worth-it', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-gondola-rides-venice', title: 'Best Gondola Rides in Venice', seoTitle: 'Best Gondola Rides in Venice: Shared, Private and Sunset Rides on the Grand Canal',
    description: 'Gondola rides in Venice: shared and private options, the Grand Canal and the quiet back canals, serenades, and how to choose a ride.',
    intro: [
      'A gondola is the most traditional way to see the canals, and it takes you through narrow waterways that no other boat can enter. Rides are short, so what matters is the route and the time of day.',
      'On this page you will find shared rides, private rides and rides that add a walk, a museum visit or a serenade.',
    ],
    sections: [
      { h: 'Shared or private', p: ['A shared gondola seats several people and costs less per person. A private gondola is for your own party and lets you ask the gondolier about the route. Check the tour page for how many people each option includes.'] },
      { h: 'Grand Canal or back canals', p: ['Routes on the Grand Canal show the palaces and bridges. Routes through the smaller canals are quieter and often more atmospheric. Ask which one the ride uses before you book.'] },
      { h: 'Time of day', p: ['Sunset rides are the most popular. Mornings are quieter and the water is calmer. Evening rides show the lit palazzi.'] },
      { h: 'Honest pros and cons', p: ['Pros: a memorable and very Venetian experience, a good photo opportunity. Cons: it is short compared with the price and can be crowded on the Grand Canal. Suits couples, families and first-time visitors. Less suited to travellers on a tight budget, who can ride the vaporetto along the Grand Canal for far less.'] },
    ],
    choose: ['Check the ride duration and the route.', 'See whether it is shared or private.', 'Book sunset slots early.', 'Confirm the departure point.'],
    faqs: [
      { q: 'How long is a gondola ride in Venice?', a: 'A standard ride lasts around half an hour. The tour page shows the duration of each option.' },
      { q: 'How many people fit in a gondola?', a: 'Gondolas seat up to about six passengers. Private rides are priced per gondola, shared rides per person. Check each option.' },
      { q: 'Is a gondola ride worth it?', a: 'For most first-time visitors, yes, if the route avoids the busiest canals. See the honest guide linked below.' },
    ],
    terms: ['gondola', 'serenade'], related: ['is-a-gondola-ride-worth-it', 'best-venice-evening-tours-and-concerts', 'best-tours-in-venice', 'best-time-to-visit-venice'],
  },
  {
    ...V, slug: 'best-murano-burano-tours-venice', title: 'Best Murano, Burano and Torcello Tours from Venice', seoTitle: 'Best Murano, Burano and Torcello Tours from Venice: Glass, Lace and Lagoon Islands',
    description: 'Boat trips to Murano, Burano and Torcello from Venice: glassblowing demonstrations, lace, the colourful houses of Burano and the Byzantine cathedral on Torcello.',
    intro: [
      'The islands of the Venetian lagoon are an easy half-day or full-day escape from the city. Murano is known for glass, Burano for lace and its brightly painted houses, and Torcello for a quiet cathedral that dates back to the earliest days of the lagoon settlement.',
      'Tours go by water bus or private boat and are often combined with a glassblowing demonstration.',
    ],
    sections: [
      { h: 'Murano', p: ['Murano glassmakers have worked here for centuries. A furnace demonstration is the main attraction, and many tours include one. Shops attached to workshops sell glass, and it is worth comparing before you buy.'] },
      { h: 'Burano and Torcello', p: ['Burano is a small fishing village famous for colourful houses and for lace, with a museum devoted to it. Torcello is almost empty by comparison and has a cathedral with Byzantine mosaics.'] },
      { h: 'Honest pros and cons', p: ['Pros: a different pace and lots of colour, and good photography. Cons: boat travel takes time, and some glass demonstrations lead into shops. Suits photographers and anyone who has already seen the main sights. Less suited to travellers with only a single day in Venice.'] },
    ],
    choose: ['Check which islands are included.', 'See whether a glassblowing demonstration is part of the tour.', 'Confirm the boat departure point and time.', 'Choose a small group for more time on each island.'],
    faqs: [
      { q: 'How long does a trip to Murano and Burano take?', a: 'A tour of both islands usually takes between four and six hours, depending on the boat and what is included.' },
      { q: 'Is a Murano glass demonstration worth it?', a: 'For most visitors, yes. See our guide linked below.' },
      { q: 'Can I go to Burano and Torcello independently?', a: 'Yes, by public water bus. A tour saves planning and adds a guide and, usually, a demonstration.' },
    ],
    terms: ['murano', 'burano', 'torcello', 'glass', 'lace', 'island'], related: ['is-a-murano-glass-visit-worth-it', 'best-venice-photography-and-hidden-gems-tours', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-venice-food-tours-and-cooking-classes', title: 'Best Food Tours and Cooking Classes in Venice', seoTitle: 'Best Food Tours and Cooking Classes in Venice: Cicchetti, Wine and Pasta',
    description: 'Food tours and cooking classes in Venice: cicchetti bar crawls, market visits, pasta and tiramisu classes, and wine tastings, with live prices.',
    intro: [
      'Venetian food is shaped by the lagoon, the spice trade and a bar culture built on cicchetti, small bites eaten standing up with a glass of wine. A good guide knows which places are worth a stop and which are tourist traps.',
      'Options range from cicchetti walks to hands-on cooking classes with a market visit.',
    ],
    sections: [
      { h: 'Cicchetti walks', p: ['These walks move between small bars and taste a few bites at each. They are a way to see parts of the city that the main routes miss, and to learn how locals eat.'] },
      { h: 'Cooking classes', p: ['Classes usually cover fresh pasta, a sauce and a dessert such as tiramisu, followed by a meal. Some begin with a visit to the Rialto market. Check the tour page for menu and group size.'] },
      { h: 'Honest pros and cons', p: ['Pros: you eat well and learn the city\'s habits. Cons: it can be a lot of food, and dietary needs must be told in advance. Suits food lovers and travellers on a longer stay. Less suited to those with strict diets unless the operator confirms they can adapt.'] },
    ],
    choose: ['Check what food and drinks are included.', 'Tell the operator about allergies when you book.', 'Prefer a small group.', 'Confirm the meeting point.'],
    faqs: [
      { q: 'What are cicchetti?', a: 'Cicchetti are small Venetian snacks, often served on bread or skewers, eaten at the bar with a glass of wine. They are the local equivalent of tapas.' },
      { q: 'Are Venice food tours suitable for vegetarians?', a: 'Often yes, but tell the operator when you book so that they can plan.' },
      { q: 'Is a Venice food tour worth it?', a: 'For most food-minded travellers, yes. See our honest guide linked below.' },
    ],
    terms: ['food', 'cicchetti', 'cooking', 'pasta', 'tiramisu', 'wine', 'tasting', 'market', 'aperitif', 'spritz'], related: ['is-a-venice-food-tour-worth-it', 'best-venice-walking-tours', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-venice-walking-tours', title: 'Best Walking Tours in Venice', seoTitle: 'Best Walking Tours in Venice: Hidden Corners, History and Neighbourhoods',
    description: 'Walking tours in Venice: St Mark\'s and the Rialto, quiet neighbourhoods like Cannaregio and Castello, the old Jewish Ghetto and themed walks.',
    intro: [
      'Venice is a walking city, and it is easy to get lost in it. A guide helps you find the quiet corners, explains how the city was built on water, and keeps you away from the most crowded routes.',
      'Tours include classic highlights, neighbourhood walks, themed routes such as Casanova or film locations, and visits to the old Jewish Ghetto.',
    ],
    sections: [
      { h: 'Highlights walks', p: ['A classic walk links St Mark\'s Square, the Rialto Bridge and the lanes between them, usually in about two hours. It is the best choice for a first morning in the city.'] },
      { h: 'Neighbourhood walks', p: ['Cannaregio, Castello and Dorsoduro are quieter and feel more lived in. They suit a second day, or a visitor who has seen the main sights already.'] },
      { h: 'Honest pros and cons', p: ['Pros: you learn how the city works and avoid wrong turns. Cons: bridges and steps make it hard for wheelchairs and strollers, and summer afternoons are hot. Suits curious first-time visitors. Less suited to anyone who cannot manage steps.'] },
    ],
    choose: ['Check the duration and the pace.', 'Look at the route: highlights or neighbourhoods.', 'Prefer an early start in summer.', 'Confirm the meeting point.'],
    faqs: [
      { q: 'Is Venice walkable?', a: 'Yes. The historic centre is compact, and most sights are within a 30 to 40 minute walk of each other, although bridges and winding lanes slow you down.' },
      { q: 'How long is a Venice walking tour?', a: 'Most last between two and three hours. The tour page shows the duration.' },
      { q: 'Are walking tours in Venice accessible?', a: 'Many bridges have steps, so accessibility is limited. Ask the operator before booking.' },
    ],
    terms: ['walking', 'walk', 'on foot', 'ghetto', 'cannaregio', 'castello', 'dorsoduro', 'casanova', 'hidden', 'neighbourhood', 'neighborhood'], related: ['best-venice-photography-and-hidden-gems-tours', 'best-venice-evening-tours-and-concerts', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-day-trips-from-venice', title: 'Best Day Trips from Venice', seoTitle: 'Best Day Trips from Venice: Verona, Padua, the Dolomites and the Prosecco Hills',
    description: 'The best day trips from Venice: Verona, Padua, Treviso and the Prosecco hills, the Dolomites and the Brenta Riviera, with travel times and how to choose.',
    intro: [
      'Venice sits close to a string of towns that make easy day trips by train, boat or coach. Padua, Treviso and Verona are all reachable in an hour or two, and the Prosecco hills and the Dolomites are a longer but rewarding day.',
      'Pick a trip that suits the time you have and the kind of day you want.',
    ],
    sections: [
      { h: 'Verona and Padua', p: ['Verona has a Roman arena and old streets, and is about an hour and a half away by fast train. Padua is closer and is known for Giotto\'s frescoes in the Scrovegni Chapel and a large university.'] },
      { h: 'Prosecco hills and Treviso', p: ['The hills north of Treviso are a wine landscape with tasting visits. Tours usually include transport, which is the safer choice if you plan to taste.'] },
      { h: 'Dolomites and the Brenta Riviera', p: ['The Dolomites are a long day by road. The Brenta Riviera, between Venice and Padua, is known for historic villas and can be done by boat on some itineraries.'] },
      { h: 'Honest pros and cons', p: ['Pros: a change from the water city and a good use of a longer stay. Cons: long days, and some places are a stretch for a single day. Suits travellers with three or more days. Less suited to those with only one or two days in Venice.'] },
    ],
    choose: ['Check the total time away and the pickup point.', 'See what is included, such as entry tickets or lunch.', 'Choose a closer trip if you are short on time.', 'Confirm the return time against your plans.'],
    faqs: [
      { q: 'What is the best day trip from Venice?', a: 'Verona and Padua suit history lovers, the Prosecco hills suit wine lovers, and the Dolomites suit hikers and photographers.' },
      { q: 'Can I visit Verona from Venice in a day?', a: 'Yes. It takes about an hour and a half each way by fast train, so it is a full but realistic day.' },
      { q: 'Is a day trip from Venice worth it?', a: 'If you have three days or more, yes. With one or two days, we would stay in the city.' },
    ],
    terms: ['day trip', 'from venice', 'verona', 'padua', 'treviso', 'prosecco', 'dolomite', 'brenta', 'riviera', 'vicenza', 'excursion'], related: ['best-murano-burano-tours-venice', 'best-venice-food-tours-and-cooking-classes', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-venice-evening-tours-and-concerts', title: 'Best Evening Tours and Concerts in Venice', seoTitle: 'Best Evening Tours and Concerts in Venice: Ghost Walks, Opera and Sunset Boats',
    description: 'Evening experiences in Venice: classical and baroque concerts in churches, opera, ghost and mystery walks, sunset gondolas and aperitivo tours.',
    intro: [
      'When the day trippers leave, Venice becomes quiet and atmospheric. Evenings are a good time for a concert in a historic church or palazzo, a walk with a storyteller or a sunset boat ride.',
      'Choose between music, a walk, and an evening on the water.',
    ],
    sections: [
      { h: 'Concerts and opera', p: ['Concerts are held in churches and palaces and often feature baroque music associated with the city. Check the programme and the venue on the tour page, as the repertoire differs from night to night.'] },
      { h: 'Ghost and mystery walks', p: ['These walks mix history with legend, taking you through lanes that are empty after dark. They suit travellers who like stories and a bit of drama.'] },
      { h: 'Honest pros and cons', p: ['Pros: fewer crowds and a different mood. Cons: lanes are poorly lit and it is easy to get lost on your own. Suits couples and anyone who likes atmosphere. Less suited to travellers who go to bed early.'] },
    ],
    choose: ['Check the start time and the venue.', 'See whether drinks or dinner are included.', 'Dress for the weather and the venue.', 'Plan your way back to your hotel.'],
    faqs: [
      { q: 'What can I do in Venice in the evening?', a: 'Concerts in historic venues, themed walks, aperitivo bars and a gondola ride are the most popular options.' },
      { q: 'Is Venice safe at night?', a: 'It is generally a calm city, but lanes are dark and easy to get lost in, so a guided evening is more relaxing.' },
      WA_FAQ,
    ],
    terms: ['evening', 'night', 'concert', 'opera', 'ghost', 'mystery', 'murder', 'sunset', 'after dark', 'vivaldi', 'jazz', 'music', 'baroque', 'dinner'], related: ['best-gondola-rides-venice', 'best-venice-walking-tours', 'best-tours-in-venice', 'venice-3-day-itinerary'],
  },
  {
    ...V, slug: 'best-venice-photography-and-hidden-gems-tours', title: 'Best Photography and Hidden Gems Tours in Venice', seoTitle: 'Best Photography and Hidden Gems Tours in Venice: Sunrise Shoots and Secret Corners',
    description: 'Photo tours and hidden-gem walks in Venice: sunrise and golden-hour shoots, quiet canals, local workshops and corners the crowds miss.',
    intro: [
      'Venice is one of the most photographed cities in the world, but the usual shots are crowded. A guided photo walk takes you to the right place at the right light, and shows you angles that most visitors miss.',
      'Hidden-gem tours do the same without the camera focus, leading you to small workshops, courtyards and quiet canals.',
    ],
    sections: [
      { h: 'Early morning and golden hour', p: ['The best light, and the fewest people, is at sunrise and in the last hour before sunset. Photo tours are timed accordingly.'] },
      { h: 'Hidden Venice', p: ['Away from the main routes, the city is quiet. Small workshops, hidden courtyards and tiny canals reward a local guide who knows where to go.'] },
      { h: 'Honest pros and cons', p: ['Pros: better photos and less crowding. Cons: early starts, and the best light depends on the weather. Suits photographers of any level and anyone who prefers quiet corners. Less suited to travellers who dislike early mornings.'] },
    ],
    choose: ['Check the start time and the light.', 'See whether tuition is part of the tour.', 'Bring a phone or camera you are comfortable with.', 'Wear comfortable shoes.'],
    faqs: [
      { q: 'When is the best time to photograph Venice?', a: 'Sunrise and the hour before sunset give the best light and the fewest people.' },
      { q: 'Do I need a professional camera for a photo tour?', a: 'No. Most tours welcome phones and teach composition that works with any camera.' },
      WA_FAQ,
    ],
    terms: ['photo', 'camera', 'sunrise', 'golden hour', 'hidden', 'secret', 'off the beaten', 'local workshop', 'artisan', 'mask'], related: ['best-venice-walking-tours', 'best-murano-burano-tours-venice', 'best-tours-in-venice', 'best-time-to-visit-venice'],
  },
  {
    ...G, slug: 'best-time-to-visit-venice', title: 'Best Time to Visit Venice: Season by Season',
    seoTitle: 'Best Time to Visit Venice: Weather, Crowds, High Water and Events by Season',
    description: 'When to visit Venice: weather, crowds, acqua alta and events by season, with the months that work best for sightseeing, gondolas and island trips.',
    intro: ['The short answer is April to early June and September to October, when the weather is mild and the crowds are smaller than in midsummer.', 'Venice is busy for much of the year, so timing matters mostly for weather, tides and festivals.'],
    sections: [
      { h: 'Spring: April to early June', p: ['Spring is mild and the light is good. It is also busy around Easter and the long weekends. Book the Doge\'s Palace and gondola rides early for these dates.'] },
      { h: 'Summer: late June to August', p: ['Summer is hot and humid, and the city is at its most crowded. Start early, rest in the afternoon and go out again in the evening. In July the Festa del Redentore is celebrated with fireworks over the water.'] },
      { h: 'Autumn: September to November', p: ['September and October are pleasant and the light is warm. In early September the Regata Storica fills the Grand Canal with historic boats. From autumn onwards, high water, known as acqua alta, can flood low areas such as St Mark\'s Square for a few hours.'] },
      { h: 'Winter: December to March', p: ['Winter is cool, misty and much quieter. Carnival takes place in February and brings masks and parties to the city. High water is possible in winter, so bring waterproof shoes and check the forecast.'] },
    ],
    choose: ['For fewer crowds, pick winter or the shoulder months.', 'For the best weather, pick May, June or September.', 'For Carnival, book accommodation and tours well ahead.', 'Check the tide forecast in autumn and winter.'],
    faqs: [
      { q: 'What is the best month to visit Venice?', a: 'May, June, September and October balance good weather with manageable crowds.' },
      { q: 'What is acqua alta?', a: 'It is the periodic high water that floods the lowest parts of the city, most often in autumn and winter. It usually lasts a few hours, and walkways are set up in busy areas.' },
      { q: 'Is Venice worth visiting in winter?', a: 'Yes. It is cooler and much quieter, and the city has a special mood in the mist.' },
    ],
    terms: ['sunset', 'evening', 'carnival', 'mask', 'photo'], related: ['venice-3-day-itinerary', 'where-to-stay-in-venice', 'best-gondola-rides-venice', 'best-tours-in-venice'],
  },
  {
    ...G, slug: 'venice-3-day-itinerary', title: 'Venice 3-Day Itinerary',
    seoTitle: 'Venice 3-Day Itinerary: St Mark\'s, the Grand Canal, the Islands and Quiet Neighbourhoods',
    description: 'A practical three-day Venice itinerary: St Mark\'s and the Doge\'s Palace, the Rialto and a gondola, Murano and Burano, and the quiet neighbourhoods.',
    intro: ['Three days is a good length for Venice: enough for the main sights, a day on the lagoon and time to slow down.', 'Book the Doge\'s Palace and any gondola or island tour first, then build each day around those times.'],
    sections: [
      { h: 'Day 1: St Mark\'s and the Grand Canal', p: ['Start at the Doge\'s Palace and St Mark\'s Basilica in the morning. Walk to the Rialto Bridge and the market area for lunch. Ride the vaporetto along the Grand Canal in the afternoon, or take a gondola at sunset.'] },
      { h: 'Day 2: The islands', p: ['Take a boat to Murano for a glass demonstration, then on to Burano for the colourful houses and lace. Add Torcello if you want a quiet end to the day.'] },
      { h: 'Day 3: Quiet Venice', p: ['Walk through Cannaregio and the old Jewish Ghetto, or cross to Dorsoduro for the Accademia and the Zattere waterfront. End with cicchetti and wine in a neighbourhood bar.'] },
    ],
    choose: ['Book timed visits before planning the rest.', 'Leave one day with no fixed plan.', 'Avoid midday at St Mark\'s in summer.'],
    faqs: [
      { q: 'Is three days enough for Venice?', a: 'Yes for the main sights plus an island trip. With two days, drop the third neighbourhood day or the islands.' },
      { q: 'Can I see Venice in one day?', a: 'You can see the main sights in one day, but it will be rushed. Staying overnight lets you see the city after the day trippers leave.' },
    ],
    terms: ['highlights', 'in a day', 'full day', 'grand canal', 'rialto'], related: ['best-time-to-visit-venice', 'where-to-stay-in-venice', 'best-murano-burano-tours-venice', 'best-doges-palace-tours-venice'],
  },
  {
    ...G, slug: 'where-to-stay-in-venice', title: 'Where to Stay in Venice: Neighbourhood Guide',
    seoTitle: 'Where to Stay in Venice: Best Areas for First Visits, Quiet and Value',
    description: 'Where to stay in Venice: San Marco, Dorsoduro, Cannaregio, Castello, San Polo and the mainland, with the pros and cons of each area.',
    intro: ['Venice is divided into six districts called sestieri. Each has a different feel, and where you sleep affects how much walking and crowd you deal with.', 'This guide describes the main choices without recommending a single hotel.'],
    sections: [
      { h: 'San Marco', p: ['The most central area, next to the Basilica and the palace. It is convenient and also the most crowded and the most expensive.'] },
      { h: 'Dorsoduro and San Polo', p: ['Dorsoduro has museums, a university and a relaxed waterfront. San Polo is close to the Rialto and the market, with many bars. Both are central and a little calmer than San Marco.'] },
      { h: 'Cannaregio and Castello', p: ['Cannaregio is residential, near the station and the Jewish Ghetto, and offers good value. Castello has quieter streets east of St Mark\'s and gardens used during the Biennale.'] },
      { h: 'The mainland', p: ['Mestre, on the mainland, is cheaper and has good train links, but you lose the atmosphere of staying in the old city.'] },
    ],
    choose: ['Decide between atmosphere and price.', 'Check how far the nearest vaporetto stop is.', 'Look at the luggage route: some hotels need a walk with steps.', 'Compare prices for your dates, as Carnival and summer weekends differ from quieter weeks.'],
    faqs: [
      { q: 'What is the best area to stay in Venice for first-timers?', a: 'Dorsoduro, San Polo and the quieter parts of San Marco are popular, because they are central and close to the main sights.' },
      { q: 'Is it cheaper to stay on the mainland?', a: 'Usually yes, but the train and bus take time. For a short stay, staying in the old city is worth the extra cost.' },
    ],
    terms: [], related: ['venice-3-day-itinerary', 'getting-around-venice-guide', 'best-time-to-visit-venice', 'best-tours-in-venice'],
  },
  {
    ...G, slug: 'venice-day-visitor-access-fee-explained', title: 'Venice Day-Visitor Access Fee Explained',
    seoTitle: 'Venice Day-Visitor Access Fee Explained: Who Pays, Who Is Exempt and Where to Check',
    description: 'What the Venice day-visitor access fee is, who it applies to, who is exempt, and where to check the current dates and amount before you travel.',
    intro: ['Venice has introduced a fee for day visitors on selected days, as a way of managing crowds. The rules, dates and amounts have changed from year to year, so this page explains the idea and points to the official source for the current details.', 'We do not list amounts or dates here, because they can change.'],
    sections: [
      { h: 'Who it applies to', p: ['It applies to day visitors who enter the historic centre on the days when the scheme is active. People staying overnight in the city are generally exempt, as are residents, workers, students and some other groups, but the exemptions are set by the city and can change.'] },
      { h: 'How to pay and prove it', p: ['The fee is paid through the city\'s official channel, and you receive a code to show if you are asked. Use only the official city website to avoid copycat sites.'] },
      { h: 'If you have a tour', p: ['Check the official website for your date. A tour ticket does not usually replace the access fee, but the tour page will tell you if anything is included.'] },
    ],
    choose: ['Check the official city website for your dates.', 'Keep your confirmation code on your phone.', 'Use only the official website to pay.'],
    faqs: [
      { q: 'Do I have to pay to enter Venice?', a: 'Not always. It depends on the date, the scheme in force that year and whether you are staying overnight. Check the official Venice city website for current rules.' },
      { q: 'Do overnight guests pay the access fee?', a: 'Overnight guests are generally exempt, but they pay a separate tourist tax through their accommodation. Check the official page for the latest rules.' },
    ],
    terms: [], related: ['best-time-to-visit-venice', 'where-to-stay-in-venice', 'getting-around-venice-guide', 'best-tours-in-venice'],
  },
  {
    ...G, slug: 'getting-around-venice-guide', title: 'Getting Around Venice',
    seoTitle: 'Getting Around Venice: Walking, Vaporetto, Water Taxis and Airport Transfers',
    description: 'How to get around Venice: walking, the vaporetto water bus, water taxis and traghetti, and how to get from the airport and the train station.',
    intro: ['There are no cars in the historic centre, so you move on foot or by boat. The system is simple once you know the basics.', 'This guide covers the main options without quoting fares, which change.'],
    sections: [
      { h: 'On foot', p: ['Walking is the main way to get around, and the historic centre is compact. Expect many bridges and steps, so luggage and strollers are a challenge.'] },
      { h: 'Vaporetto and traghetto', p: ['The vaporetto is the public water bus. Line 1 stops along the whole Grand Canal and is also a cheap way to see it. Traghetti are simple gondolas that cross the Grand Canal at a few points.'] },
      { h: 'Water taxis and the airport', p: ['Water taxis are fast and expensive, and suit groups with luggage. From Marco Polo airport you can take a bus to Piazzale Roma or a boat service to the centre. Trains arrive at the Santa Lucia station on the edge of the Grand Canal.'] },
      { h: 'Accessibility', p: ['Many bridges have steps, and some vaporetto stops are tricky with mobility aids. If this matters, ask your hotel and tour operator about the route in advance.'] },
    ],
    choose: ['Pack light.', 'Download an offline map.', 'Check which vaporetto stop is closest to your hotel.'],
    faqs: [
      { q: 'How do I get from Venice airport to the city?', a: 'You can take a bus to Piazzale Roma, a boat service to the lagoon landing stages, or a private water taxi. Check the current schedules.' },
      { q: 'Is a vaporetto pass worth it?', a: 'If you plan several trips in a day, yes. For one or two rides, single tickets are enough. Check current prices on the official site.' },
    ],
    terms: ['transfer', 'water taxi', 'boat'], related: ['where-to-stay-in-venice', 'venice-3-day-itinerary', 'best-tours-in-venice', 'venice-day-visitor-access-fee-explained'],
  },
  {
    ...G, slug: 'is-a-gondola-ride-worth-it', title: 'Is a Gondola Ride in Venice Worth It?',
    seoTitle: 'Is a Gondola Ride in Venice Worth It? An Honest Answer with Pros and Cons',
    description: 'Is a gondola ride worth it in Venice? Pros, cons, who should skip it, and how to get the best experience.',
    intro: ['For most first-time visitors, yes, but it depends on the route and the time of day. A ride on a quiet canal is memorable. A ride in a queue of gondolas on the Grand Canal is less so.'],
    sections: [
      { h: 'Pros and cons', p: ['Pros: a traditional experience, access to narrow canals and good photos. Cons: it is short for the price, and busy routes can feel crowded. A shared ride lowers the cost.'] },
      { h: 'Who should skip it', p: ['Skip it if you are on a tight budget, since the vaporetto along the Grand Canal gives a similar view for a fraction of the cost, or if you dislike small boats.'] },
    ],
    choose: ['Ask which canals the route uses.', 'Choose a sunset or early-morning slot.', 'Check whether the ride is shared or private.'],
    faqs: [{ q: 'Is a gondola ride in Venice worth it?', a: 'For most first-time visitors, yes, especially on a quiet route and at a good time of day. Budget travellers can ride the vaporetto instead.' }],
    terms: ['gondola'], related: ['best-gondola-rides-venice', 'best-time-to-visit-venice', 'getting-around-venice-guide'],
  },
  {
    ...G, slug: 'is-the-doges-palace-worth-it', title: 'Is the Doge\'s Palace Worth It?',
    seoTitle: 'Is the Doge\'s Palace Worth It? An Honest Answer with Pros and Cons',
    description: 'Is the Doge\'s Palace worth visiting? Pros, cons, who should skip it, and the tours we offer.',
    intro: ['Yes, for most visitors. It is the best place to understand how the Venetian Republic worked, and the rooms and paintings are impressive.'],
    sections: [
      { h: 'Pros and cons', p: ['Pros: striking rooms, a clear story and the Bridge of Sighs. Cons: it is crowded at midday and requires a lot of walking. A guide makes it much easier to follow.'] },
      { h: 'Who should skip it', p: ['Skip it if you have only a few hours in Venice and would rather be on the water, or if you are travelling with very young children.'] },
    ],
    choose: ['Book a time slot.', 'Check whether the prisons are included.', 'Consider a guide for context.'],
    faqs: [{ q: 'Is the Doge\'s Palace worth it?', a: 'For most visitors, yes. It combines history, politics and art in one building, and a guided visit makes it much easier to follow.' }],
    terms: ['doge', 'ducal', 'palazzo ducale', 'bridge of sighs'], related: ['best-doges-palace-tours-venice', 'is-st-marks-basilica-worth-it', 'venice-3-day-itinerary'],
  },
  {
    ...G, slug: 'is-st-marks-basilica-worth-it', title: 'Is St Mark\'s Basilica Worth It?',
    seoTitle: 'Is St Mark\'s Basilica Worth It? An Honest Answer with Pros and Cons',
    description: 'Is St Mark\'s Basilica worth visiting? Pros, cons, who should skip it, and the tours we offer.',
    intro: ['Yes, if you like history or art. The gold mosaics are unlike anything else in Italy and the history of the building is the history of Venice itself.'],
    sections: [
      { h: 'Pros and cons', p: ['Pros: extraordinary mosaics and a clear link to Venetian history. Cons: it can be crowded and dim, and queues can be long without a booked time.'] },
      { h: 'Who should skip it', p: ['If you have little time and no interest in churches, you can enjoy the exterior and the square instead.'] },
    ],
    choose: ['Book a time slot.', 'Dress modestly.', 'Consider a guide to read the mosaics.'],
    faqs: [{ q: 'Is St Mark\'s Basilica worth it?', a: 'For most visitors with an interest in history and art, yes. The mosaics are the main reason, and a guide helps you read them.' }],
    terms: ['basilica', 'st mark', 'st. mark', 'san marco', 'mosaic'], related: ['best-st-marks-basilica-tours-venice', 'is-the-doges-palace-worth-it', 'venice-3-day-itinerary'],
  },
  {
    ...G, slug: 'is-a-murano-glass-visit-worth-it', title: 'Is a Murano Glass Visit Worth It?',
    seoTitle: 'Is a Murano Glass Visit Worth It? An Honest Answer with Pros and Cons',
    description: 'Is a trip to Murano worth it? Pros, cons, who should skip it, and the island tours we offer.',
    intro: ['Yes, if you want to see glassblowing and a calmer side of the lagoon. Decide whether you want a demonstration only or a longer island trip.'],
    sections: [
      { h: 'Pros and cons', p: ['Pros: a live furnace demonstration and a change of pace from the city. Cons: some demonstrations lead into a shop, and there is no obligation to buy. Compare before purchasing.'] },
      { h: 'Who should skip it', p: ['Skip it if you have only one day in Venice, or if you are not interested in glass.'] },
    ],
    choose: ['Check whether a demonstration is included.', 'Decide whether to add Burano.', 'Compare prices before buying glass.'],
    faqs: [{ q: 'Is a Murano glass visit worth it?', a: 'For most visitors with more than a day in Venice, yes. The demonstration is the highlight, and adding Burano makes a good half day.' }],
    terms: ['murano', 'burano', 'glass'], related: ['best-murano-burano-tours-venice', 'best-venice-photography-and-hidden-gems-tours', 'venice-3-day-itinerary'],
  },
  {
    ...G, slug: 'is-a-venice-food-tour-worth-it', title: 'Is a Venice Food Tour Worth It?',
    seoTitle: 'Is a Venice Food Tour Worth It? An Honest Answer with Pros and Cons',
    description: 'Is a food tour in Venice worth it? Pros, cons, who should skip it, and the tours we offer.',
    intro: ['Yes, for most food lovers. Venice has many tourist restaurants, and a guide takes you to the places locals actually eat.'],
    sections: [
      { h: 'Pros and cons', p: ['Pros: good food, local tips and a look at the quieter side of the city. Cons: it is a lot of food, and dietary needs must be arranged in advance.'] },
      { h: 'Who should skip it', p: ['Skip it if you have severe allergies or restricted diets and the operator cannot confirm they can adapt, or if you prefer a long sit-down meal.'] },
    ],
    choose: ['Check what is included.', 'Tell the operator about dietary needs.', 'Come hungry.'],
    faqs: [{ q: 'Is a Venice food tour worth it?', a: 'For most food-minded visitors, yes. It saves you from tourist traps and teaches you how to eat like a local.' }],
    terms: ['food', 'cicchetti', 'cooking', 'wine', 'tasting'], related: ['best-venice-food-tours-and-cooking-classes', 'best-venice-walking-tours', 'venice-3-day-itinerary'],
  },
];
