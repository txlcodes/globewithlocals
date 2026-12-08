// Milan authority pages: "best tours" rankings plus information guides. Same model as Rome, Florence and
// Venice: practical, checkable information paired with a live list of our own tours matching `terms`.
// No prices, ratings, review counts, opening hours or fee amounts are hardcoded here: those come from the
// API or from the official sources named in the text. The tours API reads at most 12 terms per page.

import type { AuthorityPage } from './authority';

const M = { country: 'italy', city: 'milan' };
const G = { ...M, guide: true };

const REVIEWS_FAQ = { q: 'Are the reviews on these tours from GlobeWithLocals customers?', a: 'No. GlobeWithLocals is new. Where a tour shows reviews, they are guest reviews of this same tour from another booking platform, and each page says so. Reviews from guests who book with us are added as they come in.' };
const WA_FAQ = { q: 'Can I talk to someone before booking?', a: 'Yes. Message us on WhatsApp and we will help you choose a tour and a date.' };

export const MILAN_PAGES: AuthorityPage[] = [
  {
    ...M, slug: 'best-tours-in-milan', title: 'Best Tours in Milan', seoTitle: 'Best Tours in Milan: Top-Reviewed Guided Tours, Tickets and Day Trips',
    description: "How to pick the best tours in Milan: the Last Supper, the Duomo and its terraces, La Scala, food and cooking, and day trips to Lake Como and the Alps.",
    intro: [
      'Milan is a working city first, and its best sights do not all announce themselves. A Gothic cathedral stands in the middle of the traffic, and one of the most famous paintings in the world covers the wall of a former monastery dining room.',
      'This page ranks the tours on GlobeWithLocals by how many travellers have reviewed them on another booking platform, then explains how to choose between them. Every tour below is run by a local operator who confirms your date before you pay in full.',
    ],
    sections: [
      { h: 'What to book first in Milan', p: ["Start with the Last Supper. Entry is by timed reservation in small groups, so its time decides the shape of your day. Then add the Duomo and its terraces, and fit La Scala, the Sforza Castle and a food experience around them."] },
      { h: 'Guided tour, ticket only, or private', p: ['A small-group guided visit gives you an expert and a fixed start time. A ticket-only option suits travellers who prefer their own pace. A private tour costs more per person for a small party but lets you set the route, which suits families and anyone with specific interests.'] },
      { h: 'How many days in Milan', p: ['One full day covers the Last Supper, the Duomo and the Galleria, with La Scala if the timing works. A second day adds the Sforza Castle, Brera and an evening on the Navigli. With a third, take a day trip to Lake Como, Lake Maggiore, Verona or the Swiss Alps.'] },
      { h: 'Honest pros and cons', p: ['Pros: major art, a spectacular cathedral, serious food and easy rail links to the lakes. Cons: the historic highlights are fewer and more spread out than in Rome or Florence, and the centre feels like a business city. Suits art lovers, food lovers and anyone using Milan as a base. Less suited to travellers looking for a small, picturesque old town.'] },
    ],
    choose: ['Check the duration against your day, not just the highlights list.', 'Look at what the entry ticket includes and what is extra.', 'Prefer a stated meeting point and group size.', 'Message us if you want help matching a tour to your dates.'],
    faqs: [
      { q: 'What are the best tours in Milan?', a: 'Guided visits to the Last Supper, tickets and tours for the Duomo, visits to La Scala and day trips to Lake Como and St. Moritz are among the most reviewed. The list on this page is ordered by review count.' },
      { q: 'Should I book Milan tours in advance?', a: 'Yes for the Last Supper, which is visited only with a timed reservation. Walking tours and food experiences are usually more flexible.' },
      REVIEWS_FAQ, WA_FAQ,
    ],
    terms: [], related: ['top-rated-tours-in-milan', 'best-last-supper-tours-milan', 'best-duomo-and-rooftop-tickets-milan', 'best-lake-como-day-trips-from-milan', 'best-food-and-aperitivo-tours-milan', 'milan-3-day-itinerary', 'best-time-to-visit-milan'],
  },
  {
    ...M, topRated: true, slug: 'top-rated-tours-in-milan', title: 'Top-Rated Tours in Milan',
    seoTitle: 'Top-Rated Tours in Milan: Highest-Rated Guided Tours and Day Trips',
    description: 'The highest-rated tours in Milan, ranked by traveller rating with a minimum review count: cooking classes, lake and mountain days, art visits and rides, with live prices.',
    intro: [
      'These are the best-rated tours in Milan that we offer, ranked by traveller rating. To keep the list meaningful, a tour needs a minimum number of reviews to appear, and transfers and shuttles are left out because they are rated on a different basis.',
      'The ratings come from travellers who took the same tour through another booking platform. GlobeWithLocals is new, so these are not reviews of bookings made with us, and each card says so. Prices are per person and update live.',
    ],
    sections: [
      { h: 'How we rank these tours', p: ['We sort by average rating first and by the number of reviews second, and we require a minimum number of reviews so that a handful of five-star ratings cannot push a tour to the top.'] },
      { h: 'What the ratings do and do not tell you', p: ['A high rating means most travellers were happy with the guide, the timing and the organisation. It does not tell you whether the tour suits you. A pasta class and a long day in the Alps can both rate highly and be completely different days. Read the tour page for the duration, the meeting point and what is included.'] },
      { h: 'If you only book two things in Milan', p: ["See the Last Supper, because there is nothing else like it, and then choose between a cooking class in the city and a day on Lake Como. If the Last Supper does not appear in the ranking above, it has its own page with every option."] },
    ],
    choose: ['Look at the number of reviews as well as the rating.', 'Match the tour to the kind of day you want, not only to the score.', 'Check what the price includes and the group size.', 'Message us on WhatsApp if you want help choosing a date.'],
    faqs: [
      { q: 'What are the best-rated tours in Milan?', a: 'The page above ranks them by rating with a minimum number of reviews. Cooking classes, small-group lake and mountain days and guided bike rides tend to rate very highly.' },
      REVIEWS_FAQ,
      { q: 'Are the prices on this page up to date?', a: 'Yes. Prices are per person and are read live from each tour page.' },
    ],
    terms: [], related: ['best-tours-in-milan', 'best-cooking-classes-milan', 'best-lake-como-day-trips-from-milan', 'best-last-supper-tours-milan', 'milan-3-day-itinerary'],
  },
  {
    ...M, slug: 'best-last-supper-tours-milan', title: 'Best Last Supper Tours in Milan', seoTitle: "Best Last Supper Tours in Milan: Guided Visits to Leonardo's Cenacolo",
    description: "Last Supper tours in Milan: guided visits with timed entry, combined routes with the Duomo or Sforza Castle, and what to check before booking.",
    intro: [
      "Leonardo da Vinci painted the Last Supper, called the Cenacolo in Italian, on the wall of the refectory beside the church of Santa Maria delle Grazie, under the patronage of Ludovico Sforza, the ruler of Milan.",
      'Visitors enter in small groups at a reserved time and stay for a short viewing. Tours range from a focused guided visit to half-day routes that add the old centre, the castle or the cathedral.',
    ],
    sections: [
      { h: 'Why the visit is timed', p: ['Leonardo did not use true fresco. He painted on a dry wall, which let him work slowly and add detail but left the surface fragile. Controlled, small-group entry is part of how it is protected, and it also means you see it without a large crowd.'] },
      { h: 'Short visit or combined tour', p: ['A short guided visit suits a full itinerary or a tight schedule. A combined walk adds context, linking the painting to the Sforza court and the city around it. Check whether the other stops are visited inside or only seen from outside.'] },
      { h: 'Arriving and identification', p: ['Tickets are tied to a time and often to the names of visitors. Give names exactly as they appear on your identification, bring that document, and reach the meeting point ahead of the stated time, because a missed slot is generally not moved.'] },
      { h: 'Honest pros and cons', p: ['Pros: a world-famous work seen in the room it was painted for, in calm conditions. Cons: the viewing is brief and the time is fixed. Suits almost anyone with an interest in art or history. Less suited to travellers who cannot commit to a set hour.'] },
    ],
    choose: ['Confirm that the entry ticket is included.', 'Check the language of the guide.', 'See whether the tour is the painting only or a longer walk.', 'Enter visitor names carefully and bring identification.'],
    faqs: [
      { q: 'Do I need to book the Last Supper in advance?', a: 'Yes. Entry is by timed reservation. Choose your date and time on the tour page and the operator will confirm.' },
      { q: 'How long do you get with the Last Supper?', a: 'The viewing inside the refectory is short and timed, with a longer total for guided tours that include an introduction. Check the duration on the tour page.' },
      { q: 'Where is the Last Supper?', a: 'In the refectory next to the church of Santa Maria delle Grazie, west of the Duomo. Your confirmation gives the exact meeting point.' },
    ],
    terms: ['last supper', 'cenacolo', 'refectory', "vinci's supper", "leonardo's wall", "leonardo's supper"], related: ['how-to-see-the-last-supper-milan', 'best-sforza-castle-and-leonardo-tours-milan', 'best-duomo-and-rooftop-tickets-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-duomo-and-rooftop-tickets-milan', title: 'Best Duomo and Rooftop Tickets and Tours in Milan', seoTitle: 'Best Milan Duomo Tickets and Tours: Cathedral, Rooftop Terraces and Guided Visits',
    description: 'Milan Duomo tickets and tours: cathedral entry, the rooftop terraces by stairs or lift, guided visits and combined routes, with what each option covers.',
    intro: [
      "Milan's cathedral is a vast Gothic building in pale marble, crowded with spires and statues and topped by the gilded Madonnina. Its terraces are the unusual part: you can walk on the roof among the pinnacles.",
      'Options include cathedral entry alone, terrace tickets reached by stairs or lift, and guided visits that explain both.',
    ],
    sections: [
      { h: 'Cathedral, terraces or both', p: ['The ticket types are separate, and entry to the cathedral does not automatically include the roof. Read the tour page for exactly which areas are covered, such as the interior, the terraces, the museum or the archaeological area beneath.'] },
      { h: 'Stairs or lift', p: ['A lift option saves the long climb up. There are still steps and sloping surfaces once you are on the roof, so it is not the same as step-free access. Ask before booking if mobility matters.'] },
      { h: 'Dress and security', p: ['It is a working cathedral. Cover shoulders and knees, expect a security check and avoid large bags. Terrace access can be affected by bad weather.'] },
      { h: 'Honest pros and cons', p: ['Pros: a remarkable roof walk and wide views over the city, on clear days towards the Alps. Cons: it is busy, and the stone is exposed to sun and rain. Suits first-time visitors and photographers. Less suited to anyone who is uneasy with heights or uneven footing.'] },
    ],
    choose: ['Check whether the terraces are included.', 'Decide between stairs and lift.', 'See whether a live guide, an audio guide or no guide is included.', 'Dress for a church and for the weather.'],
    faqs: [
      { q: 'Can you go on the roof of Milan Cathedral?', a: 'Yes. The terraces are open to ticket holders, by stairs or lift depending on the ticket. Weather and works can affect access.' },
      { q: 'Does a Duomo ticket include the rooftop?', a: 'Not always. Some tickets cover the interior only. The tour page lists what is included.' },
      { q: 'What should I wear to the Duomo?', a: 'Cover your shoulders and knees and wear shoes with good grip if you are going up to the terraces.' },
    ],
    terms: ['cathedral', 'spires', 'duomo terraces', 'duomo complex', 'duomo insider', 'duomo interior', 'at the duomo', 'and duomo', 'marble skyline'], related: ['how-to-visit-milan-duomo', 'best-last-supper-tours-milan', 'best-walking-tours-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-sforza-castle-and-leonardo-tours-milan', title: 'Best Sforza Castle and Leonardo Tours in Milan', seoTitle: 'Best Sforza Castle, Leonardo da Vinci and Museum Tours in Milan',
    description: "Sforza Castle and Leonardo tours in Milan: Michelangelo's Rondanini Pietà, the science and technology museum, the Ambrosiana and guided routes.",
    intro: [
      "Leonardo spent many productive years in Milan, and the city keeps his trail visible: the castle of his patrons, a large science and technology museum that bears his name, and the Ambrosiana library with its collection of his drawings.",
      'These tours and tickets follow that thread beyond the Last Supper.',
    ],
    sections: [
      { h: 'Castello Sforzesco', p: ["The Sforza fortress now houses several museums. One of its treasures is the Rondanini Pietà, the sculpture Michelangelo was still working on at the end of his life. The courtyards can be walked through separately from the museums."] },
      { h: 'The science and technology museum', p: ['The Museo Nazionale Scienza e Tecnologia Leonardo da Vinci has models inspired by his machines alongside trains, ships and a submarine. It is a good choice with children. Some areas, including the submarine interior, may need a separate booking.'] },
      { h: 'The Ambrosiana', p: ['The Pinacoteca Ambrosiana is a compact gallery near the Duomo, known for works including Caravaggio\'s Basket of Fruit and pages connected to Leonardo. What is on display from the notebooks changes.'] },
    ],
    choose: ['Check which museum the ticket is for.', 'See whether a guide or an audio guide is included.', 'Check the guide language.', 'Allow extra time for the large science museum.'],
    faqs: [
      { q: 'Is the Sforza Castle worth visiting?', a: 'Yes for most visitors. The courtyards are pleasant, and the museums hold the Rondanini Pietà. It sits beside Sempione Park.' },
      { q: 'Which Milan museum is best for children?', a: 'The science and technology museum is a popular family choice, with large exhibits and hands-on areas. Check activity details and ages on the tour page.' },
    ],
    terms: ['sforza', 'rondanini', 'castello', 'da vinci museum', 'science museum', 'leonardo galleries', 'inventor', 'ambrosiana', 'playlab'], related: ['best-last-supper-tours-milan', 'best-walking-tours-milan', 'milan-3-day-itinerary', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-la-scala-tours-milan', title: 'Best La Scala Tours in Milan', seoTitle: 'Best La Scala Tours in Milan: Theatre Museum Tickets and Guided Visits',
    description: "La Scala tours in Milan: museum tickets, guided theatre visits and opera-themed walks, and what you can expect to see of the auditorium.",
    intro: [
      "Teatro alla Scala is one of the world's great opera houses, with a plain façade that hides a red and gold auditorium of tiered boxes. Its museum tells the story through portraits, instruments, costumes and memorabilia.",
      'Choose between a museum ticket, a guided visit and walks that follow Verdi and the opera through the city.',
    ],
    sections: [
      { h: 'Seeing the auditorium', p: ['Museum visitors can usually look into the auditorium from some of the boxes. This is not guaranteed: rehearsals, performances and technical work can close the view, sometimes at short notice.'] },
      { h: 'A visit is not a performance ticket', p: ['The tours and tickets here are for visiting. Unless a tour page says otherwise, they do not include a seat at an opera, ballet or concert. For performances, check the theatre\'s official website.'] },
      { h: 'Honest pros and cons', p: ['Pros: a legendary house in the very centre, easy to pair with the Duomo and the Galleria. Cons: the museum is small and the auditorium view depends on the day. Suits opera and theatre lovers. Less suited to travellers who expect a full backstage visit unless it is stated.'] },
    ],
    choose: ['Check whether a guide is included.', 'Read what is said about the auditorium view.', 'Do not assume a performance is included.', 'Pair it with a walk through the Galleria and Piazza del Duomo.'],
    faqs: [
      { q: 'Can I see inside La Scala without attending an opera?', a: 'Yes. The museum is open to visitors and often includes a view of the auditorium from a box, when rehearsals and works allow.' },
      { q: 'How long does a La Scala visit take?', a: 'Around an hour is typical for the museum. Guided options and walks differ, so check the tour page.' },
    ],
    terms: ['scala', 'opera', 'verdi', 'recital'], related: ['best-walking-tours-milan', 'best-duomo-and-rooftop-tickets-milan', 'milan-3-day-itinerary', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-san-siro-stadium-tours-milan', title: 'Best San Siro Stadium Tours in Milan', seoTitle: 'Best San Siro Stadium Tours and Football Museum Tickets in Milan',
    description: 'San Siro stadium tours and football museum tickets in Milan: what you see inside the Giuseppe Meazza stadium, match-day changes and Casa Milan.',
    intro: [
      'San Siro, officially the Stadio Giuseppe Meazza, is the shared home of AC Milan and Inter. It is one of the most recognisable football grounds in Europe, with its great spiral towers.',
      'Options include stadium and museum visits and the AC Milan museum at Casa Milan, which is in a different part of the city.',
    ],
    sections: [
      { h: 'What a stadium visit covers', p: ['A visit usually includes the stands and views of the pitch, and some options add the changing rooms and players\' tunnel. Access to particular areas changes with the event calendar, so read the tour page.'] },
      { h: 'Match days and events', p: ['Visits are reduced, changed or suspended around matches and concerts. Check your date before you plan the rest of the day around it. A stadium visit is not a match ticket.'] },
      { h: 'Casa Milan is separate', p: ['Mondo Milan, the club museum at Casa Milan, is not inside San Siro. Check the address on your ticket before you set off.'] },
    ],
    choose: ['Check which areas are included.', 'Confirm your date is not a match or event day.', 'Make sure you know whether the ticket is for the stadium or Casa Milan.', 'Check the museum arrangements on the tour page.'],
    faqs: [
      { q: 'Can you tour San Siro?', a: 'Yes, on most non-event days. What is open depends on the calendar, so check the details for your date.' },
      { q: 'Does a San Siro tour include a football match?', a: 'No. Tours are visits to the stadium and museum. Match tickets are sold separately by the clubs.' },
    ],
    terms: ['meazza', 'stadium', 'casa milan', 'san siro behind', 'san siro at', 'san siro tunnel'], related: ['best-walking-tours-milan', 'getting-around-milan-guide', 'milan-3-day-itinerary', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-food-and-aperitivo-tours-milan', title: 'Best Food and Aperitivo Tours in Milan', seoTitle: 'Best Food Tours in Milan: Aperitivo, Tasting Walks and Wine',
    description: 'Food tours in Milan: tasting walks, aperitivo and wine experiences, what Milanese dishes to look for and how to choose.',
    intro: [
      'Aperitivo is a Milanese ritual: a drink in the early evening with something to eat alongside. It sits next to a food tradition of saffron risotto, breaded veal cutlet, ossobuco and panettone.',
      'Tours range from street food walks to sommelier tastings and dinner strolls by the canals.',
    ],
    sections: [
      { h: 'Tasting walks', p: ['A walk moves between bakeries, delicatessens and bars, with a taste at each. It is a good way to learn neighbourhoods such as Brera and the historic centre. Count the stops and check whether drinks are included.'] },
      { h: 'Aperitivo and wine', p: ['Some experiences are seated tastings with wine and cured meats and cheese, which suit anyone who would rather not walk. Lombardy has its own wines, including sparkling Franciacorta.'] },
      { h: 'Dietary needs', p: ['Tell the operator about allergies and dietary requirements when you book. Many tastings are built on dairy, gluten and cured meat, so alternatives need to be arranged ahead.'] },
      { h: 'Honest pros and cons', p: ['Pros: a relaxed way into local habits and good company in the evening. Cons: portions and quality of included drinks vary between formats. Suits food lovers and solo travellers. Less suited to those with strict diets unless the operator confirms they can adapt.'] },
    ],
    choose: ['Count the tastings and check whether they add up to a meal.', 'Check which drinks are included.', 'Tell the operator about allergies.', 'Pick walking or seated according to your energy.'],
    faqs: [
      { q: 'What is aperitivo in Milan?', a: 'A pre-dinner drink served with snacks, anything from a few bites to a generous spread depending on the bar.' },
      { q: 'What food is Milan known for?', a: 'Risotto alla milanese with saffron, cotoletta, ossobuco and panettone are the classic examples.' },
      WA_FAQ,
    ],
    terms: ['food', 'tasting', 'aperitivo', 'aperitif', 'wine', 'nibbles', 'salumi', 'brera bites', 'balsamic', 'neighbourhood kitchens'], related: ['best-cooking-classes-milan', 'best-navigli-tours-milan', 'best-walking-tours-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-cooking-classes-milan', title: 'Best Cooking Classes in Milan', seoTitle: 'Best Cooking Classes in Milan: Fresh Pasta, Pizza and Tiramisu',
    description: 'Cooking classes in Milan: fresh pasta, pizza and tiramisu in restaurant and home kitchens, what to expect and how to choose.',
    intro: [
      'A cooking class gives you an unhurried few hours in a city that moves quickly. You make the food, then sit down and eat it.',
      'Settings include restaurant kitchens, dedicated studios and private homes, with menus built around pasta, pizza and tiramisu.',
    ],
    sections: [
      { h: 'Restaurant, studio or home', p: ['A restaurant or studio class is organised and sociable. A class in a home is smaller and more personal, with the host\'s own way of doing things. The exact address for home classes is often shared after booking.'] },
      { h: 'What you will make', p: ['Egg pasta with a sauce and tiramisu is the common pairing. Pizza classes concentrate on dough and shaping. These are Italian classics rather than strictly Milanese dishes, so read the menu if you want regional cooking.'] },
      { h: 'Honest pros and cons', p: ['Pros: a hands-on skill to take home and a meal at the end. Cons: it takes a good part of an afternoon or evening, and dough that has to rest is often prepared in advance. Suits beginners, couples and families. Less suited to experienced cooks looking for advanced technique.'] },
    ],
    choose: ['Read the menu.', 'Check the group size and how hands-on it is.', 'See whether wine or other drinks are included.', 'Tell the host about allergies when you book.'],
    faqs: [
      { q: 'Are Milan cooking classes suitable for beginners?', a: 'Yes. Most are designed for people with no experience.' },
      { q: 'Can children join a cooking class?', a: 'Many classes welcome children, but age rules differ. Check the tour page or ask us.' },
      { q: 'Do I eat what I cook?', a: 'In most classes, yes. The tour page says whether a meal and drinks are included.' },
    ],
    terms: ['cooking', 'tiramisu', 'pasta', 'pizzaiolo', 'pizza dough', 'pizza making', 'cesarina', 'four-course table'], related: ['best-food-and-aperitivo-tours-milan', 'best-navigli-tours-milan', 'milan-3-day-itinerary', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-navigli-tours-milan', title: 'Best Navigli Tours in Milan', seoTitle: 'Best Navigli Tours in Milan: Canal Walks, Tastings and Rides',
    description: 'Navigli tours in Milan: heritage walks along the canals, tasting walks, bike and Segway routes, and when to go.',
    intro: [
      'The Navigli are the canals that once carried goods into Milan, including material for the building of the Duomo. Today the towpaths of the Naviglio Grande and the Naviglio Pavese are lined with bars, studios and restaurants.',
      'Tours explore the area on foot, with food, or as part of a longer ride across the city.',
    ],
    sections: [
      { h: 'Daytime and evening', p: ['By day the canals are quieter and you can look into courtyards and workshops. From early evening the area fills with people having aperitivo, which is the atmosphere many visitors come for.'] },
      { h: 'The history behind the water', p: ['Much of the old canal network has since been covered over. A heritage walk explains the locks, the washhouses where laundry was done, and how the district changed.'] },
      { h: 'Honest pros and cons', p: ['Pros: a lively, walkable district with a different character from the centre. Cons: busy and noisy on weekend evenings, and the water level is lowered at times for maintenance. Suits couples, groups of friends and food lovers. Less suited to travellers expecting canals on the scale of Venice.'] },
    ],
    choose: ['Decide between a history walk and a tasting walk.', 'Check how much of a longer city ride is spent at the canals.', 'Choose daytime for quiet, evening for atmosphere.', 'Confirm the meeting point.'],
    faqs: [
      { q: 'Are the Navigli worth visiting?', a: 'For most visitors, yes, especially around aperitivo time or on a walk that explains their history.' },
      { q: 'How do I get to the Navigli?', a: 'Porta Genova and the Darsena basin are the usual starting points and are well served by public transport.' },
    ],
    terms: ['navigli', 'canal'], related: ['best-food-and-aperitivo-tours-milan', 'best-walking-tours-milan', 'where-to-stay-in-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-walking-tours-milan', title: 'Best Walking Tours in Milan', seoTitle: 'Best Walking Tours in Milan: Historic Centre, Brera and Hidden Corners',
    description: 'Walking tours in Milan: the Duomo, Galleria and La Scala, Brera, legends and mystery walks, street art districts and orientation strolls.',
    intro: [
      'Milan keeps much of its interest behind doors: courtyards, cloisters and small churches that are easy to walk past. A guide who knows which door to try changes the city.',
      'Walks range from a first look at the centre to themed routes through legends, architecture and newer districts.',
    ],
    sections: [
      { h: 'The classic centre', p: ['The usual route links Piazza del Duomo, the Galleria Vittorio Emanuele II, Piazza della Scala and often the Sforza Castle. It is a sensible first morning.'] },
      { h: 'Beyond the centre', p: ['Brera has narrow streets and art. Isola and Porta Nuova show the contemporary city, including the planted towers of the Bosco Verticale. Porta Venezia is known for Art Nouveau façades, and the Monumental Cemetery is an open-air sculpture museum.'] },
      { h: 'Honest pros and cons', p: ['Pros: context for a city that does not explain itself, and mostly flat ground. Cons: sights are more spread out than in many Italian centres, and summer afternoons are hot. Suits curious first-time and returning visitors. Less suited to anyone who only wants interiors.'] },
    ],
    choose: ['Check whether any interiors are included or only exteriors.', 'Look at the route: classic centre or a particular district.', 'Check the guide language.', 'Wear comfortable shoes.'],
    faqs: [
      { q: 'Is Milan a walkable city?', a: 'The centre is, and it is mostly flat. Use the metro or trams to reach outer districts.' },
      { q: 'What can I see on a Milan walking tour?', a: 'Most introductory walks cover the Duomo square, the Galleria and the area around La Scala. The tour page lists the stops.' },
      WA_FAQ,
    ],
    terms: ['on foot', 'stroll', 'centre walk', 'heritage walk', 'murals walk', 'art walk', 'legends', 'orientation', 'secret stories', 'fashion walk', 'crimes walk'], related: ['best-duomo-and-rooftop-tickets-milan', 'best-navigli-tours-milan', 'milan-3-day-itinerary', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-day-trips-from-milan', title: 'Best Day Trips from Milan', seoTitle: 'Best Day Trips from Milan: Lake Como, St. Moritz, Verona and More',
    description: 'The best day trips from Milan: Lake Como, the Bernina railway and St. Moritz, Lake Maggiore, Verona and Lake Garda, Genoa and Portofino, and wine country.',
    intro: [
      'Milan is one of the best bases in Italy for day trips. Lakes are close by, the Swiss Alps are within a long day, and Verona, Genoa and the wine hills of Piedmont are all possible.',
      'Pick a trip by how long you want to spend on the road and what kind of scenery you are after.',
    ],
    sections: [
      { h: 'Lakes', p: ['Lake Como is the most popular, with Bellagio and Varenna as the villages most tours aim for. Lake Maggiore has the Borromean Islands. Lake Garda is further and is often combined with Verona.'] },
      { h: 'Mountains', p: ['Tours to St. Moritz combine a coach with the red train over the Bernina line. Other options go by cable car towards the high glaciers. These are long days, and mountain weather can change plans.'] },
      { h: 'Cities and wine', p: ['Verona offers a Roman arena and old streets, Genoa a dense historic centre often paired with Portofino, and the Langhe hills cellar visits and tastings.'] },
      { h: 'Honest pros and cons', p: ['Pros: great variety from one base. Cons: the longer trips spend many hours travelling and give short stops. Suits travellers with at least two or three days. Less suited to those who only have one day and have not yet seen Milan.'] },
    ],
    choose: ['Compare time at the destination with time on the road.', 'See whether boats, trains and entry tickets are included.', 'Carry your passport or national identity card for trips into Switzerland.', 'Confirm the departure point in Milan and the return arrangement.'],
    faqs: [
      { q: 'What is the best day trip from Milan?', a: 'Lake Como is the easiest choice for most people. St. Moritz with the Bernina railway is the pick for mountain scenery.' },
      { q: 'Can I visit Switzerland from Milan in a day?', a: 'Yes. Day tours go to Lugano and to St. Moritz. Bring a valid passport or identity card and check entry rules for your nationality.' },
    ],
    terms: ['from milan', 'day trip', 'moritz', 'como', 'bellagio', 'verona', 'juliet', 'maggiore', 'genoa', 'langhe hills', 'winery', 'skyway'], related: ['best-lake-como-day-trips-from-milan', 'best-st-moritz-bernina-day-trips-from-milan', 'best-verona-and-lake-garda-day-trips-from-milan', 'lake-como-or-lake-maggiore-from-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-lake-como-day-trips-from-milan', title: 'Best Lake Como Day Trips from Milan', seoTitle: 'Best Lake Como Day Trips from Milan: Bellagio, Varenna and Lugano',
    description: 'Lake Como day trips from Milan: Bellagio, Varenna and Como town by coach, train and boat, with or without Lugano, and how to choose.',
    intro: [
      'Lake Como is shaped like an upside-down Y, with steep green slopes, waterside villas and villages linked by boat. It is the favourite escape from Milan.',
      'Tours differ mostly in how you get there, which villages you visit and whether Switzerland is added.',
    ],
    sections: [
      { h: 'Which villages', p: ['Bellagio sits where the branches of the lake meet. Varenna, across the water, is smaller and easy to reach by train. Como is the main town at the southern end of the western branch. Some tours add the gorge at Bellano or the village of Cadenabbia.'] },
      { h: 'Coach or train', p: ['Coach tours are simple, with one vehicle for the day. Train tours with a guide tend to go to the eastern shore through Varenna and avoid road traffic. Both normally rely on boats for part of the route.'] },
      { h: 'Adding Lugano', p: ['A Como and Lugano day shows you two countries but splits your time. Choose it if the idea of seeing both appeals more than a slow afternoon in one village.'] },
      { h: 'Honest pros and cons', p: ['Pros: beautiful scenery and an easy change from the city. Cons: boats and villages are crowded in summer and on weekends, and boat plans depend on weather and timetables. Suits nearly everyone. Less suited to travellers with mobility limits, because villages have steps and slopes.'] },
    ],
    choose: ['Check which villages you actually visit.', 'See whether the boat ride is included in the price.', 'Compare coach with train.', 'Carry identification if Lugano is on the route.'],
    faqs: [
      { q: 'Can I see Lake Como in a day from Milan?', a: 'Yes. A day is enough for one to three places on the lake. It is not enough to see all of it.' },
      { q: 'Bellagio or Varenna?', a: 'Bellagio is better known and has more shops. Varenna is quieter. Many tours visit both.' },
      { q: 'Do I need a passport for Lake Como?', a: 'Lake Como is in Italy. Carry your passport or identity card if the tour continues to Lugano in Switzerland.' },
    ],
    terms: ['como', 'bellagio', 'varenna', 'lugano', 'bellano'], related: ['lake-como-or-lake-maggiore-from-milan', 'best-day-trips-from-milan', 'best-st-moritz-bernina-day-trips-from-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-st-moritz-bernina-day-trips-from-milan', title: 'Best St. Moritz and Bernina Train Day Trips from Milan', seoTitle: 'Best Bernina Red Train and St. Moritz Day Trips from Milan',
    description: 'Day trips from Milan to St. Moritz with the Bernina red train: how the route works, what to pack, which direction to choose and what is included.',
    intro: [
      'The Bernina line climbs between Tirano in Italy and St. Moritz in Switzerland, past glaciers, lakes and curving viaducts. It is part of a UNESCO World Heritage listing for the Rhaetian Railway.',
      'Day tours from Milan usually go one way by coach and use the train for the mountain section.',
    ],
    sections: [
      { h: 'Red train and panoramic cars', p: ['Regular red trains and the Bernina Express with panoramic coaches run over the same line. Do not assume a tour includes panoramic cars or the express service. Read the tour page for the train that is used.'] },
      { h: 'Which direction', p: ['Some days ride the train first and visit St. Moritz afterwards, others do the reverse. The scenery is the same. The order changes when you arrive in town and how the afternoon feels.'] },
      { h: 'What to bring', p: ['Bring a passport or identity card, warm layers even in summer, and sunglasses. Switzerland uses the Swiss franc, although cards are widely accepted.'] },
      { h: 'Honest pros and cons', p: ['Pros: some of the finest rail scenery in Europe with no planning. Cons: a very long day with only a short stay in St. Moritz, and snow or railway works can change the route. Suits scenery lovers. Less suited to young children or anyone who dislikes long coach rides.'] },
    ],
    choose: ['Check which train and which class are included.', 'See how long you have in St. Moritz.', 'Confirm the departure point in Milan.', 'Check what happens if the line is disrupted.'],
    faqs: [
      { q: 'Can I ride the Bernina train on a day trip from Milan?', a: 'Yes. Several tours combine a coach from Milan with the train between Tirano and St. Moritz.' },
      { q: 'Do I need a passport?', a: 'Bring a valid passport or identity card, since the trip crosses into Switzerland. Check entry rules for your nationality.' },
    ],
    terms: ['moritz', 'bernina', 'tirano', 'red train', 'diavolezza'], related: ['best-lake-como-day-trips-from-milan', 'best-day-trips-from-milan', 'best-time-to-visit-milan', 'best-tours-in-milan'],
  },
  {
    ...M, slug: 'best-verona-and-lake-garda-day-trips-from-milan', title: 'Best Verona and Lake Garda Day Trips from Milan', seoTitle: 'Best Verona, Sirmione and Lake Garda Day Trips from Milan',
    description: 'Day trips from Milan to Verona and Lake Garda: the Arena, Juliet\'s house, Sirmione and boat rides, by coach or train.',
    intro: [
      'Verona and Sirmione sit to the east of Milan and pair naturally: a Roman and medieval city, then a narrow peninsula reaching into Lake Garda.',
      'Choose a combined coach day for both, or a rail trip if you want Verona alone.',
    ],
    sections: [
      { h: 'Verona', p: ["The Arena, Piazza delle Erbe and the house associated with Juliet are the usual stops. Shakespeare's Juliet is fictional, so treat the balcony as a piece of popular tradition. Entry to the sights is not always included."] },
      { h: 'Sirmione', p: ['Sirmione has a moated castle at the entrance to the old town and ruins of a large Roman villa at the tip of the peninsula. Boat rides around it are offered on some tours.'] },
      { h: 'Honest pros and cons', p: ['Pros: two very different places in one day. Cons: a long day with only a short stay in each, and Sirmione is crowded in summer. Suits travellers who will not have another chance to head east. Less suited to anyone who wants to explore Verona properly.'] },
    ],
    choose: ['Check whether you want both places or Verona alone.', 'See whether the boat ride and any entry tickets are included.', 'Check the time allowed at each stop.', 'Note that a rail ticket is transport only unless a guide is listed.'],
    faqs: [
      { q: 'Can I visit Verona and Lake Garda in one day from Milan?', a: 'Yes. Combined tours visit Verona and Sirmione, with a shorter stay in each.' },
      { q: 'Is Verona easy to reach from Milan by train?', a: 'Yes, there are direct trains. Check current timetables with the rail operator.' },
    ],
    terms: ['verona', 'juliet', 'sirmione', 'garda'], related: ['best-day-trips-from-milan', 'best-lake-como-day-trips-from-milan', 'getting-around-milan-guide', 'best-tours-in-milan'],
  },
  {
    ...G, slug: 'how-to-see-the-last-supper-milan', title: 'How to See the Last Supper in Milan',
    seoTitle: 'How to See the Last Supper in Milan: Reservations, Entry and What to Expect',
    description: 'How to visit the Last Supper: timed reservations, ticket only or guided, identification, arrival and what happens inside.',
    intro: ['You need a reservation for a specific date and time. You can reserve through the official ticketing service of the museum or book a guided visit that includes entry.', 'Fix this visit first and plan the rest of your Milan days around it.'],
    sections: [
      { h: 'Reserving', p: ['Choose between the official ticket and a guided tour. A guided tour includes someone to explain the painting and handles the group reservation. Check on the tour page that entry is included in the price.'] },
      { h: 'On the day', p: ['Bring identification matching the booked names and arrive ahead of your time. Large bags are not allowed inside. The group passes through controlled doors into the refectory, views the painting for a short, fixed period and then leaves.'] },
      { h: 'What to look for', p: ['Leonardo chose the moment after Jesus announces that one of the apostles will betray him, and the reactions ripple outwards in groups of three. The lines of the painted room lead the eye to the head of Christ. A Crucifixion by another painter covers the opposite wall.'] },
      { h: 'If your dates do not work', p: ['Try other times and neighbouring days, and compare guided options, including longer walks. Send us your dates on WhatsApp and we will check what can be arranged.'] },
    ],
    choose: ['Pick the date before building your itinerary.', 'Give names exactly as on identification.', 'Check the meeting point, which may not be the museum door.', 'Allow spare time to get there.'],
    faqs: [
      { q: 'Can I see the Last Supper without a reservation?', a: 'Do not count on it. Entry is by timed reservation.' },
      { q: 'Can I take photos of the Last Supper?', a: 'Rules are set by the museum and can change. Follow the signs and staff instructions, and never use flash.' },
    ],
    terms: ['last supper', 'cenacolo', 'refectory'], related: ['best-last-supper-tours-milan', 'how-to-visit-milan-duomo', 'milan-3-day-itinerary'],
  },
  {
    ...G, slug: 'how-to-visit-milan-duomo', title: 'How to Visit Milan Cathedral and Its Rooftop',
    seoTitle: 'How to Visit Milan Duomo: Ticket Types, Rooftop Access and Dress Code',
    description: 'How to visit Milan Cathedral: which ticket covers what, stairs or lift to the terraces, dress code, security and the best time of day.',
    intro: ['Decide first what you want to see: the interior, the terraces, or both. Tickets are organised around those choices.', 'Check current ticket types, prices and opening times on the tour page or the official cathedral website.'],
    sections: [
      { h: 'Ticket types', p: ['Options can include the cathedral, the terraces, the Duomo Museum and the archaeological area below the church, singly or combined. Compare the inclusions rather than the names.'] },
      { h: 'Order of the visit', p: ['The terrace entrance is separate from the main doors. If your ticket has a time slot, build the visit around it and see the other areas before or after.'] },
      { h: 'What to wear and carry', p: ['Cover shoulders and knees. Expect security screening and leave bulky luggage elsewhere. On the roof, wear shoes with grip and bring sun protection in summer.'] },
      { h: 'When to go', p: ['Mornings tend to be calmer. Late in the day the light on the marble is warmer. On a clear day the view from the terraces can reach the Alps.'] },
    ],
    choose: ['Check that the terraces are included if you want them.', 'Choose lift or stairs.', 'Keep your ticket to hand between areas.', 'Look at the weather forecast.'],
    faqs: [
      { q: 'Is the Duomo rooftop worth it?', a: 'For most visitors, yes. Walking among the spires is the part that sets this cathedral apart. Skip it if heights or uneven surfaces are a problem.' },
      { q: 'Can I visit the Duomo with luggage?', a: 'Large bags and suitcases are not allowed. Leave them at your hotel or a luggage storage point.' },
    ],
    terms: ['cathedral', 'spires', 'duomo terraces', 'duomo complex', 'duomo insider', 'duomo interior'], related: ['best-duomo-and-rooftop-tickets-milan', 'how-to-see-the-last-supper-milan', 'milan-3-day-itinerary'],
  },
  {
    ...G, slug: 'lake-como-or-lake-maggiore-from-milan', title: 'Lake Como or Lake Maggiore from Milan?',
    seoTitle: 'Lake Como or Lake Maggiore from Milan: Which Day Trip to Choose',
    description: 'Lake Como compared with Lake Maggiore as a day trip from Milan: villages, the Borromean Islands, getting there and who each lake suits.',
    intro: ['Choose Lake Como for villages on steep shores and the widest choice of tours. Choose Lake Maggiore for island palaces and gardens.', 'Both work as a day from Milan, by tour or by train.'],
    sections: [
      { h: 'Lake Como', p: ['The draw is the scenery between Bellagio, Varenna and the other villages, seen from the boat. By train, Varenna is reached from Milano Centrale, and Como town has services from more than one Milan station.'] },
      { h: 'Lake Maggiore', p: ['From the town of Stresa, boats go to the Borromean Islands: Isola Bella with its palace and terraced garden, Isola Madre with its botanical garden and Isola dei Pescatori, a small fishing village. The palace and gardens are seasonal, so check they are open on your date.'] },
      { h: 'Going on your own', p: ['Both lakes are reachable by train, with boats from the shore. Check rail and boat timetables for your day, particularly outside summer when sailings are reduced. A tour saves you from matching the connections.'] },
    ],
    choose: ['Como for villages and variety.', 'Maggiore for islands, palaces and gardens.', 'Check the season before choosing Maggiore.', 'Take a tour if you would rather not plan boat connections.'],
    faqs: [
      { q: 'Which lake is better from Milan, Como or Maggiore?', a: 'Neither is better for everyone. Como is the more famous choice. Maggiore suits people who like gardens and historic houses.' },
      { q: 'Can I see both lakes in one day?', a: 'We would not advise it. One lake already fills a day.' },
    ],
    terms: ['como', 'bellagio', 'varenna', 'maggiore', 'borromean'], related: ['best-lake-como-day-trips-from-milan', 'best-day-trips-from-milan', 'getting-around-milan-guide'],
  },
  {
    ...G, slug: 'milan-3-day-itinerary', title: 'Milan 3-Day Itinerary',
    seoTitle: 'Milan 3-Day Itinerary: Last Supper, Duomo, Brera, the Navigli and Lake Como',
    description: 'A practical three-day Milan itinerary: the Duomo and La Scala, the Last Supper, the Sforza Castle, Brera and the Navigli, and a day on Lake Como.',
    intro: ['Three days gives you two in the city and one outside it.', 'Reserve the Last Supper first, and move the days below around so that its time fits. Check closing days for each museum before you settle the order.'],
    sections: [
      { h: 'Day 1: The centre', p: ['Visit the Duomo and its terraces, walk through the Galleria Vittorio Emanuele II to Piazza della Scala and see the La Scala museum. Finish with aperitivo.'] },
      { h: 'Day 2: Leonardo, the castle and the canals', p: ['See the Last Supper at your reserved time. Walk to the Sforza Castle and Sempione Park, then on to Brera for its lanes and picture gallery. Spend the evening on the Navigli.'] },
      { h: 'Day 3: Out of the city', p: ['Take a day on Lake Como. If you prefer mountains, choose St. Moritz with the Bernina line. If you would rather stay, book a cooking class and visit the science museum or San Siro.'] },
    ],
    choose: ['Fix the Last Supper time first.', 'Check museum closing days.', 'Keep one evening free.', 'Choose one day trip rather than two.'],
    faqs: [
      { q: 'Is three days enough for Milan?', a: 'Yes. It covers the main sights comfortably and leaves a day for the lakes.' },
      { q: 'Can I see Milan in one day?', a: 'You can see the Duomo, the Galleria and La Scala, plus the Last Supper if you have a reservation that fits.' },
    ],
    terms: ['last supper', 'cathedral', 'terraces', 'scala', 'navigli', 'como'], related: ['how-to-see-the-last-supper-milan', 'how-to-visit-milan-duomo', 'where-to-stay-in-milan', 'best-time-to-visit-milan', 'best-tours-in-milan'],
  },
  {
    ...G, slug: 'best-time-to-visit-milan', title: 'Best Time to Visit Milan: Season by Season',
    seoTitle: 'Best Time to Visit Milan: Weather, Crowds, Fashion Week and Design Week',
    description: 'When to visit Milan: weather by season, fashion and design weeks, August closures, and the months that suit lake and mountain day trips.',
    intro: ['Spring and early autumn are the most comfortable times for walking and day trips.', 'Big trade and fashion events matter as much as the weather, because they affect accommodation prices.'],
    sections: [
      { h: 'Spring', p: ['Mild weather and gardens coming into flower on the lakes. The furniture fair and Design Week, usually in April, bring large crowds and higher hotel prices.'] },
      { h: 'Summer', p: ['Hot and humid in the city. The lakes are popular, especially at weekends. In August many Milanese leave and some independent shops and restaurants close for holidays.'] },
      { h: 'Autumn', p: ['September and October are pleasant, with fashion week in September. November is often grey and damp.'] },
      { h: 'Winter', p: ['Cold, sometimes foggy and good for museums. La Scala traditionally opens its season in early December, around the feast of Sant\'Ambrogio. Some lake villas, gardens and boat services pause or reduce in winter.'] },
    ],
    choose: ['Check the event calendar before choosing dates.', 'Pick spring or early autumn for lakes.', 'In winter, confirm that lake sights are open.', 'In summer, plan museums for the hottest hours.'],
    faqs: [
      { q: 'What is the best month to visit Milan?', a: 'May, June, September and October are good choices, as long as you check for major events.' },
      { q: 'Is Milan worth visiting in winter?', a: 'Yes for art, opera, food and shopping. Lake trips are quieter, with fewer places open.' },
    ],
    terms: [], related: ['milan-3-day-itinerary', 'where-to-stay-in-milan', 'best-lake-como-day-trips-from-milan', 'best-tours-in-milan'],
  },
  {
    ...G, slug: 'where-to-stay-in-milan', title: 'Where to Stay in Milan: Neighbourhood Guide',
    seoTitle: 'Where to Stay in Milan: Centre, Brera, Navigli, Porta Venezia and Centrale',
    description: 'Where to stay in Milan: the historic centre, Brera, the Navigli, Porta Venezia, Isola and the Centrale station area, with the pros and cons of each.',
    intro: ['Milan has a good public transport network, so you do not have to sleep beside the Duomo. Being near a metro stop matters more.', 'This guide describes areas without recommending particular hotels.'],
    sections: [
      { h: 'Centre and Brera', p: ['The centre puts you within walking distance of the Duomo and La Scala. Brera is prettier and full of restaurants. Both are among the more expensive areas.'] },
      { h: 'Navigli', p: ['A good choice for evenings out. It can be noisy at night, especially at weekends.'] },
      { h: 'Porta Venezia and Isola', p: ['Porta Venezia has handsome buildings, gardens and plenty of places to eat. Isola is lively and contemporary, close to Porta Garibaldi station.'] },
      { h: 'Around Centrale', p: ['Practical for early trains and airport connections, with a wide range of hotels. It is less atmospheric, and the streets around any large station call for ordinary care with bags.'] },
    ],
    choose: ['Stay near a metro stop.', 'Think about your day trip departure point.', 'Decide between nightlife and quiet.', 'Check event dates, which affect prices.'],
    faqs: [
      { q: 'What is the best area to stay in Milan for first-timers?', a: 'The centre or Brera if budget allows. Porta Venezia is a good alternative with easy transport.' },
      { q: 'Is it convenient to stay near Milano Centrale?', a: 'Yes for transport. Choose it for connections more than for atmosphere.' },
    ],
    terms: [], related: ['getting-around-milan-guide', 'milan-3-day-itinerary', 'best-time-to-visit-milan', 'best-tours-in-milan'],
  },
  {
    ...G, slug: 'getting-around-milan-guide', title: 'Getting Around Milan and from the Airports',
    seoTitle: 'Getting Around Milan: Metro, Trams, Stations and Airport Transfers',
    description: 'How to get around Milan: metro, trams and walking, the main railway stations, and how to reach the city from Malpensa, Linate and Bergamo airports.',
    intro: ['Milan is easy to move around: a metro, an extensive tram network and a mostly flat centre.', 'Fares and timetables change, so check them with the operators.'],
    sections: [
      { h: 'Metro, trams and walking', p: ['The metro is the quickest way across town. Trams, including some historic wooden cars, are a pleasant way to see the streets. Keep your ticket until you have left the system.'] },
      { h: 'Airports', p: ['From Malpensa, the Malpensa Express train runs to Cadorna and Centrale stations, and coaches also serve the city. Linate is the closest airport and is on metro line M4. Bergamo Orio al Serio is linked to Milan by coach.'] },
      { h: 'Stations', p: ['Centrale, Porta Garibaldi and Cadorna serve different routes. Check which one your train or tour leaves from, and validate paper regional tickets before boarding where required.'] },
      { h: 'Restricted traffic', p: ['The centre has restricted traffic zones with charges. If you are driving, check the current rules before entering. Most visitors do not need a car.'] },
    ],
    choose: ['Check which airport you are using.', 'Check which station your trip leaves from.', 'Buy tickets from official machines or apps.', 'Watch your bags in crowded stations and trams.'],
    faqs: [
      { q: 'How do I get from Malpensa to central Milan?', a: 'By the Malpensa Express train, by airport coach or by taxi or private transfer. Check current schedules.' },
      { q: 'Do I need a car in Milan?', a: 'No. Public transport and walking cover the city, and day trips run by train or coach.' },
    ],
    terms: ['malpensa', 'rail ticket', 'tram', 'linate'], related: ['where-to-stay-in-milan', 'milan-3-day-itinerary', 'best-day-trips-from-milan', 'best-tours-in-milan'],
  },
];
