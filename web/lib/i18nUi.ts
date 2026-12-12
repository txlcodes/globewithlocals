import type { City, Lang } from './i18nTours';

const UI: Record<Lang, Record<string, string>> = {
  fr: { locale: 'fr-FR', og: 'fr_FR', name: 'français', read: 'Lire en français', hubLink: 'Visites à Florence',
    hubTitle: 'Meilleures visites à Florence : billets, visites guidées et excursions', hubH1: 'Les meilleures visites à Florence',
    hubDesc: 'Les visites de Florence les plus commentées : galerie de l’Académie, Offices, Duomo, Chianti et excursions, avec les prix à jour.',
    hubIntro: 'Ces visites sont classées selon le nombre d’avis laissés par des voyageurs sur une autre plateforme de réservation. GlobeWithLocals est un site récent : ces avis ne proviennent pas de réservations faites chez nous. La réservation se fait sur les pages en anglais.',
    guides: 'Guides de Florence', rating: 'Note {r} sur 5 ({n} avis publiés sur une autre plateforme)', from: 'À partir de {p} $US', perPerson: 'par personne', duration: 'Durée', book: 'Voir les disponibilités et réserver', bookNote: 'La réservation se fait sur la page en anglais.',
    description: 'Description', highlights: 'Les points forts', itinerary: 'Itinéraire', included: 'Inclus', excluded: 'Non inclus', meeting: 'Point de rendez-vous', faq: 'Questions fréquentes', choose: 'Comment choisir', tours: 'Visites', whatsapp: 'Écrivez-nous sur WhatsApp' },
  de: { locale: 'de-DE', og: 'de_DE', name: 'Deutsch', read: 'Auf Deutsch lesen', hubLink: 'Touren in Florenz',
    hubTitle: 'Die besten Touren in Florenz: Tickets, Führungen und Ausflüge', hubH1: 'Die besten Touren in Florenz',
    hubDesc: 'Die meistbewerteten Touren in Florenz: Accademia, Uffizien, Dom, Chianti und Tagesausflüge, mit aktuellen Preisen.',
    hubIntro: 'Diese Touren sind nach der Anzahl der Bewertungen sortiert, die Reisende auf einer anderen Buchungsplattform abgegeben haben. GlobeWithLocals ist neu: Die Bewertungen stammen nicht aus Buchungen bei uns. Gebucht wird auf den englischen Seiten.',
    guides: 'Florenz-Ratgeber', rating: 'Bewertung {r} von 5 ({n} Bewertungen auf einer anderen Plattform)', from: 'Ab {p} US$', perPerson: 'pro Person', duration: 'Dauer', book: 'Verfügbarkeit prüfen und buchen', bookNote: 'Die Buchung erfolgt auf der englischen Seite.',
    description: 'Beschreibung', highlights: 'Höhepunkte', itinerary: 'Ablauf', included: 'Inbegriffen', excluded: 'Nicht inbegriffen', meeting: 'Treffpunkt', faq: 'Häufige Fragen', choose: 'So wählen Sie aus', tours: 'Touren', whatsapp: 'Schreiben Sie uns auf WhatsApp' },
  es: { locale: 'es-ES', og: 'es_ES', name: 'español', read: 'Leer en español', hubLink: 'Tours en Florencia',
    hubTitle: 'Los mejores tours en Florencia: entradas, visitas guiadas y excursiones', hubH1: 'Los mejores tours en Florencia',
    hubDesc: 'Los tours de Florencia con más opiniones: Academia, Uffizi, Duomo, Chianti y excursiones, con precios actualizados.',
    hubIntro: 'Estos tours están ordenados según el número de opiniones que los viajeros han dejado en otra plataforma de reservas. GlobeWithLocals es un sitio nuevo: esas opiniones no proceden de reservas hechas con nosotros. La reserva se realiza en las páginas en inglés.',
    guides: 'Guías de Florencia', rating: 'Valoración {r} de 5 ({n} opiniones en otra plataforma)', from: 'Desde {p} US$', perPerson: 'por persona', duration: 'Duración', book: 'Ver disponibilidad y reservar', bookNote: 'La reserva se realiza en la página en inglés.',
    description: 'Descripción', highlights: 'Lo más destacado', itinerary: 'Itinerario', included: 'Incluido', excluded: 'No incluido', meeting: 'Punto de encuentro', faq: 'Preguntas frecuentes', choose: 'Cómo elegir', tours: 'Tours', whatsapp: 'Escríbenos por WhatsApp' },
  it: { locale: 'it-IT', og: 'it_IT', name: 'italiano', read: 'Leggi in italiano', hubLink: 'Tour a Firenze',
    hubTitle: 'I migliori tour a Firenze: biglietti, visite guidate ed escursioni', hubH1: 'I migliori tour a Firenze',
    hubDesc: 'I tour di Firenze con più recensioni: Accademia, Uffizi, Duomo, Chianti ed escursioni, con prezzi aggiornati.',
    hubIntro: 'Questi tour sono ordinati in base al numero di recensioni lasciate dai viaggiatori su un’altra piattaforma di prenotazione. GlobeWithLocals è un sito nuovo: le recensioni non provengono da prenotazioni fatte con noi. La prenotazione avviene sulle pagine in inglese.',
    guides: 'Guide di Firenze', rating: 'Voto {r} su 5 ({n} recensioni su un’altra piattaforma)', from: 'Da {p} US$', perPerson: 'a persona', duration: 'Durata', book: 'Controlla la disponibilità e prenota', bookNote: 'La prenotazione avviene sulla pagina in inglese.',
    description: 'Descrizione', highlights: 'Punti salienti', itinerary: 'Itinerario', included: 'Incluso', excluded: 'Non incluso', meeting: 'Punto d’incontro', faq: 'Domande frequenti', choose: 'Come scegliere', tours: 'Tour', whatsapp: 'Scrivici su WhatsApp' },
};

// City wording that replaces the Florence defaults above.
const VENICE: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Venise', hubTitle: 'Meilleures visites à Venise : billets, visites guidées et excursions', hubH1: 'Les meilleures visites à Venise', guides: 'Guides de Venise',
    hubDesc: 'Les visites de Venise les plus commentées : palais des Doges, basilique Saint-Marc, gondoles, Murano, Burano et excursions, avec les prix à jour.' },
  de: { hubLink: 'Touren in Venedig', hubTitle: 'Die besten Touren in Venedig: Tickets, Führungen und Ausflüge', hubH1: 'Die besten Touren in Venedig', guides: 'Venedig-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Venedig: Dogenpalast, Markusdom, Gondeln, Murano, Burano und Tagesausflüge, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en Venecia', hubTitle: 'Los mejores tours en Venecia: entradas, visitas guiadas y excursiones', hubH1: 'Los mejores tours en Venecia', guides: 'Guías de Venecia',
    hubDesc: 'Los tours de Venecia con más opiniones: Palacio Ducal, Basílica de San Marcos, góndolas, Murano, Burano y excursiones, con precios actualizados.' },
  it: { hubLink: 'Tour a Venezia', hubTitle: 'I migliori tour a Venezia: biglietti, visite guidate ed escursioni', hubH1: 'I migliori tour a Venezia', guides: 'Guide di Venezia',
    hubDesc: 'I tour di Venezia con più recensioni: Palazzo Ducale, Basilica di San Marco, gondole, Murano, Burano ed escursioni, con prezzi aggiornati.' },
};

const ROME: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Rome', hubTitle: 'Meilleures visites à Rome : billets, visites guidées et excursions', hubH1: 'Les meilleures visites à Rome', guides: 'Guides de Rome',
    hubDesc: 'Les visites de Rome les plus commentées : Colisée, musées du Vatican, chapelle Sixtine, galerie Borghèse et excursions, avec les prix à jour.' },
  de: { hubLink: 'Touren in Rom', hubTitle: 'Die besten Touren in Rom: Tickets, Führungen und Ausflüge', hubH1: 'Die besten Touren in Rom', guides: 'Rom-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Rom: Kolosseum, Vatikanische Museen, Sixtinische Kapelle, Galleria Borghese und Tagesausflüge, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en Roma', hubTitle: 'Los mejores tours en Roma: entradas, visitas guiadas y excursiones', hubH1: 'Los mejores tours en Roma', guides: 'Guías de Roma',
    hubDesc: 'Los tours de Roma con más opiniones: Coliseo, Museos Vaticanos, Capilla Sixtina, Galería Borghese y excursiones, con precios actualizados.' },
  it: { hubLink: 'Tour a Roma', hubTitle: 'I migliori tour a Roma: biglietti, visite guidate ed escursioni', hubH1: 'I migliori tour a Roma', guides: 'Guide di Roma',
    hubDesc: 'I tour di Roma con più recensioni: Colosseo, Musei Vaticani, Cappella Sistina, Galleria Borghese ed escursioni, con prezzi aggiornati.' },
};

const MILAN: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Milan', hubTitle: 'Meilleures visites à Milan : billets, visites guidées et excursions', hubH1: 'Les meilleures visites à Milan', guides: 'Guides de Milan',
    hubDesc: 'Les visites de Milan les plus commentées : cathédrale et toits, La Cène, château des Sforza, La Scala, San Siro et lac de Côme, avec les prix à jour.' },
  de: { hubLink: 'Touren in Mailand', hubTitle: 'Die besten Touren in Mailand: Tickets, Führungen und Ausflüge', hubH1: 'Die besten Touren in Mailand', guides: 'Mailand-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Mailand: Dom und Dachterrassen, Das Abendmahl, Castello Sforzesco, La Scala, San Siro und Comer See, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en Milán', hubTitle: 'Los mejores tours en Milán: entradas, visitas guiadas y excursiones', hubH1: 'Los mejores tours en Milán', guides: 'Guías de Milán',
    hubDesc: 'Los tours de Milán con más opiniones: Duomo y terrazas, La Última Cena, Castillo Sforzesco, La Scala, San Siro y lago de Como, con precios actualizados.' },
  it: { hubLink: 'Tour a Milano', hubTitle: 'I migliori tour a Milano: biglietti, visite guidate ed escursioni', hubH1: 'I migliori tour a Milano', guides: 'Guide di Milano',
    hubDesc: 'I tour di Milano con più recensioni: Duomo e terrazze, Cenacolo, Castello Sforzesco, La Scala, San Siro e Lago di Como, con prezzi aggiornati.' },
};

const NAPLES: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Naples', hubTitle: 'Meilleures visites à Naples : Pompéi, Vésuve, côte amalfitaine et gastronomie', hubH1: 'Les meilleures visites à Naples', guides: 'Guides de Naples',
    hubDesc: 'Les visites de Naples les plus commentées : Pompéi, Herculanum, Vésuve, côte amalfitaine, Capri, pizza et centre historique, avec les prix à jour.' },
  de: { hubLink: 'Touren in Neapel', hubTitle: 'Die besten Touren in Neapel: Pompeji, Vesuv, Amalfiküste und Kulinarik', hubH1: 'Die besten Touren in Neapel', guides: 'Neapel-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Neapel: Pompeji, Herculaneum, Vesuv, Amalfiküste, Capri, Pizza und Altstadt, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en Nápoles', hubTitle: 'Los mejores tours en Nápoles: Pompeya, Vesubio, costa amalfitana y gastronomía', hubH1: 'Los mejores tours en Nápoles', guides: 'Guías de Nápoles',
    hubDesc: 'Los tours de Nápoles con más opiniones: Pompeya, Herculano, Vesubio, costa amalfitana, Capri, pizza y centro histórico, con precios actualizados.' },
  it: { hubLink: 'Tour a Napoli', hubTitle: 'I migliori tour a Napoli: Pompei, Vesuvio, Costiera Amalfitana e gastronomia', hubH1: 'I migliori tour a Napoli', guides: 'Guide di Napoli',
    hubDesc: 'I tour di Napoli con più recensioni: Pompei, Ercolano, Vesuvio, Costiera Amalfitana, Capri, pizza e centro storico, con prezzi aggiornati.' },
};

const PARIS: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Paris', hubTitle: 'Meilleures visites à Paris : tour Eiffel, Louvre, Seine et Versailles', hubH1: 'Les meilleures visites à Paris', guides: 'Guides de Paris',
    hubDesc: 'Les visites de Paris les plus commentées : tour Eiffel, Louvre, croisières sur la Seine, Versailles, Montmartre et gastronomie, avec les prix à jour.' },
  de: { hubLink: 'Touren in Paris', hubTitle: 'Die besten Touren in Paris: Eiffelturm, Louvre, Seine und Versailles', hubH1: 'Die besten Touren in Paris', guides: 'Paris-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Paris: Eiffelturm, Louvre, Seine-Fahrten, Versailles, Montmartre und Kulinarik, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en París', hubTitle: 'Los mejores tours en París: torre Eiffel, Louvre, Sena y Versalles', hubH1: 'Los mejores tours en París', guides: 'Guías de París',
    hubDesc: 'Los tours de París con más opiniones: torre Eiffel, Louvre, cruceros por el Sena, Versalles, Montmartre y gastronomía, con precios actualizados.' },
  it: { hubLink: 'Tour a Parigi', hubTitle: 'I migliori tour a Parigi: Torre Eiffel, Louvre, Senna e Versailles', hubH1: 'I migliori tour a Parigi', guides: 'Guide di Parigi',
    hubDesc: 'I tour di Parigi con più recensioni: Torre Eiffel, Louvre, crociere sulla Senna, Versailles, Montmartre e gastronomia, con prezzi aggiornati.' },
};

const BARCELONA: Record<Lang, Record<string, string>> = {
  fr: { hubLink: 'Visites à Barcelone', hubTitle: 'Meilleures visites à Barcelone : Sagrada Família, parc Güell, Montserrat et tapas', hubH1: 'Les meilleures visites à Barcelone', guides: 'Guides de Barcelone',
    hubDesc: 'Les visites de Barcelone les plus commentées : Sagrada Família, parc Güell, maisons de Gaudí, Montserrat, flamenco, tapas et voile, avec les prix à jour.' },
  de: { hubLink: 'Touren in Barcelona', hubTitle: 'Die besten Touren in Barcelona: Sagrada Família, Park Güell, Montserrat und Tapas', hubH1: 'Die besten Touren in Barcelona', guides: 'Barcelona-Ratgeber',
    hubDesc: 'Die meistbewerteten Touren in Barcelona: Sagrada Família, Park Güell, Gaudí-Häuser, Montserrat, Flamenco, Tapas und Segeln, mit aktuellen Preisen.' },
  es: { hubLink: 'Tours en Barcelona', hubTitle: 'Los mejores tours en Barcelona: Sagrada Familia, Park Güell, Montserrat y tapas', hubH1: 'Los mejores tours en Barcelona', guides: 'Guías de Barcelona',
    hubDesc: 'Los tours de Barcelona con más opiniones: Sagrada Familia, Park Güell, casas de Gaudí, Montserrat, flamenco, tapas y vela, con precios actualizados.' },
  it: { hubLink: 'Tour a Barcellona', hubTitle: 'I migliori tour a Barcellona: Sagrada Família, Park Güell, Montserrat e tapas', hubH1: 'I migliori tour a Barcellona', guides: 'Guide di Barcellona',
    hubDesc: 'I tour di Barcellona con più recensioni: Sagrada Família, Park Güell, case di Gaudí, Montserrat, flamenco, tapas e vela, con prezzi aggiornati.' },
};

const BY_CITY: Partial<Record<City, Record<Lang, Record<string, string>>>> = { venice: VENICE, rome: ROME, milan: MILAN, naples: NAPLES, paris: PARIS, barcelona: BARCELONA };

export const ui = (l: Lang, city: City = 'florence'): Record<string, string> => ({ ...UI[l], ...BY_CITY[city]?.[l] });
