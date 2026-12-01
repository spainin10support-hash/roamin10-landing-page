import { balearicDestinations } from './balearic-destinations'
import { canaryDestinations } from './canary-destinations'
import { greeceDestinations } from './greece-destinations'

export type HotelPick = {
  name: string
  neighbourhood: string
  description: string
  priceBand: string
  href: string
}

export type CityImage = { src: string; alt: string; caption: string; credit?: string; creditUrl?: string; license?: string; licenseUrl?: string }

export type Destination = {
  name: string
  slug: string
  country: string
  countrySlug: string
  region: string
  airport: string
  image: string
  imageData?: CityImage
  weather: string
  weatherDetails: { temp: number; condition: string; wind: string; sunlight: string }
  highlights: string
  description: string
  whyVisit: string
  thingsToDo: string[]
  stayIn: string
  scamShield: string
  hotels: HotelPick[]
  quickFacts?: { bestFor: string; idealStay: string; bestMonths: string; airportToCentre: string }
  neighbourhoods?: { name: string; description: string }[]
  eatDrink?: string
  gettingThereAround?: string
  whenToGo?: string
  dayTrips?: string[]
  faq?: { question: string; answer: string }[]
}

const hotelLink = 'https://www.booking.com/'

export const destinations: Destination[] = [
  { name: 'Alicante', slug: 'alicante', country: 'Spain', countrySlug: 'spain', region: 'Costa Blanca', airport: 'ALC', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alicante-Lo7WnV9U0S5X5LKp5nmiTm6vpHeAOX.jpg', imageData: { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alicante-Lo7WnV9U0S5X5LKp5nmiTm6vpHeAOX.jpg', alt: 'Row of tuk-tuks parked outside Hotel Meliá Alicante, with palm trees and flags beside the hotel', caption: 'Tuk-tuks parked up outside Hotel Meliá Alicante.' }, weather: '24° · Clear', weatherDetails: { temp: 24, condition: 'Sunny', wind: '10 km/h', sunlight: '11 hours' }, highlights: 'Marina · Old Town · Postiguet', description: 'Alicante is the Costa Blanca city that doesn\'t try too hard. You get a proper sandy beach, a castle on a hill, a palm-lined promenade and some of the best rice dishes in Spain, all within walking distance of each other.', whyVisit: 'I like Alicante because it gives you a proper city break and a sandy beach without making you choose between the two. Swim at Postiguet in the morning, wander the old town by lunch, and still be back on the seafront for sunset.\n\nStart on the Explanada de España, the wavy marble promenade lined with palm trees. It\'s made for an early stroll, before the sun gets ideas. Then head up to Santa Bárbara castle. It\'s free to enter, and there\'s a lift inside the rock from Postiguet beach, which I\'m very grateful for in July.\n\nThe old town, Barrio de Santa Cruz, climbs the hill below the castle in a tangle of narrow, flower-filled lanes. Wear comfy shoes. I learnt that one the hard way.\n\nThen there\'s the food. This is rice country, so order an arroz a banda and don\'t rush it. Proper rice is cooked to order, so if it lands on your table in five minutes, be suspicious. Finish with a horchata, or pick up some turrón, the nougat this part of Spain is famous for.\n\nIt\'s also easy. The airport is close, the centre is compact enough to do without a car, and it feels calmer than its louder neighbours down the coast. A weekend works. A week works better.', thingsToDo: ['Walk the Explanada de España and order a horchata.', 'Climb Castillo de Santa Bárbara for harbour views.', 'Swim at Postiguet, then eat rice near the marina.'], stayIn: 'Ensanche Diputación keeps the beach, station and old town within an easy walk.', scamShield: 'Agree taxi fares before leaving the airport and check seafood prices by weight before ordering.', hotels: [{ name: 'Hotel Meliá Alicante', neighbourhood: 'Postiguet / marina', description: 'I would stay here for the location: the sea is right outside and the old town is close enough for a lazy wander. It is a useful base when you want beach mornings and restaurant evenings.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Benidorm', slug: 'benidorm', country: 'Spain', countrySlug: 'spain', region: 'Costa Blanca', airport: 'ALC', image: '/benidorm-skyline.png', weather: '23° · Sunny', weatherDetails: { temp: 23, condition: 'Sunny', wind: '12 km/h', sunlight: '10 hours' }, highlights: 'Levante · Old Town · Sierra Helada', description: 'Benidorm pairs a dramatic skyline with huge sandy beaches, lively promenades, and surprisingly wild coastal walks.', whyVisit: 'Forget the outdated clichés because Benidorm genuinely surprises you when you see it up close. It has some of the finest urban sand and cleanest turquoise water on the entire eastern coast. I love how unpretentious and high-energy it is; you can spend the morning hiking the wild cliffs of Sierra Helada where there is absolute silence, and by evening you are tucked away in the cobbled Old Town eating incredible Basque pinchos far away from the high-rise strip. It is efficient, walkable, and entirely unapologetic about knowing how to have a good time.', thingsToDo: ['Compare the lively Levante beach stretch with the expansive golden sweep of Poniente at golden hour.', 'Head up into the labyrinth of the Old Town around Calle Santo Domingo for proper local atmosphere and pintxos.', 'Tackle the Serra Gelada coastal trail out to the old watchtower for sweeping cliffside views.'], stayIn: 'Poniente side for a more relaxed, residential vibe, or the Old Town for historic character.', scamShield: 'Watch out for street shell-game tricksters operating near the busy beachfront boardwalks. Always confirm metered rates or flat fares with taxi drivers before setting off from late-night zones.', hotels: [{ name: 'Hotel Villa Venecia Small Luxury Gourmet', neighbourhood: 'Old Town', description: 'Perched right on the dramatic rock edge between both major beaches with stunning sea vistas.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Valencia', slug: 'valencia', country: 'Spain', countrySlug: 'spain', region: 'Valencian Community', airport: 'VLC', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1400&q=88', weather: '22° · Sunny', weatherDetails: { temp: 22, condition: 'Sunny', wind: '11 km/h', sunlight: '10 hours' }, highlights: 'Ruzafa · Turia · City of Arts', description: 'Futuristic architecture meets sprawling green parks and the true home of paella.', whyVisit: 'Valencia gives you room to breathe without sacrificing any of the culture. Because they turned an old riverbed slicing through the middle of the town into a massive sunken park, you can cycle everywhere under palm trees from the medieval gates straight down to wide open beaches. It feels balanced, deeply creative, and fiercely proud of its culinary roots—this is where authentic rice culture reigns supreme.', thingsToDo: ['Rent a bike and ride the Turia Gardens all the way down to the futuristic City of Arts and Sciences.', 'Book a proper Sunday lunchtime paella (made the traditional way) near Malvarrosa beach.', 'Lose yourself among the ironwork and vibrant food stalls inside the central modernist market.'], stayIn: 'El Carmen for historic medieval character, or Ruzafa for creative cafes and evening energy.', scamShield: 'Real paella is cooked fresh to order—if a restaurant promises it in five minutes, keep walking. Verify that the taxi meter is switched on when heading out from the main high-speed train station.', hotels: [{ name: 'Las Arenas Balneario Resort', neighbourhood: 'Las Arenas', description: 'Grand historic coastal luxury with direct access to Las Arenas beach.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Barcelona', slug: 'barcelona', country: 'Spain', countrySlug: 'spain', region: 'Catalonia', airport: 'BCN', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1400&q=88', weather: '21° · Partly Cloudy', weatherDetails: { temp: 21, condition: 'Partly Cloudy', wind: '15 km/h', sunlight: '9 hours' }, highlights: 'Eixample · Gràcia · Barceloneta', description: 'Gothic quarters, sea breeze and modernista architecture, edited down to what you actually need.', whyVisit: 'Barcelona is a big city that behaves like a collection of villages. One minute you are under Gaudí\'s ceilings, the next you are in a lantern-lit lane in El Born with a vermouth in your hand. You get a city beach, a mountain lookout and some of Europe\'s best eating in a layout that is easy to walk. The trick is choosing the right neighbourhood and booking the big sights before you land.', thingsToDo: ['Book timed tickets for La Sagrada Família and Park Güell before you arrive.', 'Walk the Modernista route through Eixample, then wander El Born and the Gothic Quarter.', 'Take the funicular up Montjuïc or arrive early for sunset at the Bunkers del Carmel.'], stayIn: 'Eixample is the safest first-timer choice: grand streets, Modernisme on every corner, good transport and quieter nights. Choose Gothic Quarter or El Born for medieval lanes and atmosphere, Gràcia for village energy, Barceloneta for beach access, or Poblenou for quieter sand and a local feel.', scamShield: 'Keep phones and bags off outer restaurant tables on La Rambla and near Barceloneta. Wear your bag in front in metro queues and at busy landmarks, use official taxi ranks only, and ignore distraction tricks, fake police wallet checks and unofficial ticket helpers.', hotels: [{ name: 'Hotel Arts Barcelona', neighbourhood: 'Barceloneta', description: 'Beachfront luxury high-rise beside the Olympic Port marina with floor-to-ceiling views.', priceBand: 'Check current rates', href: hotelLink }, { name: 'Hotel 1898', neighbourhood: 'La Rambla', description: 'A historic building with a rooftop pool for atmosphere without staying beside the beach crowds.', priceBand: 'Check current rates', href: hotelLink }, { name: 'H10 Cubik', neighbourhood: 'Eixample', description: 'A modern design hotel and comfortable mid-range base for a first visit.', priceBand: 'Check current rates', href: hotelLink }], quickFacts: { bestFor: 'First-time city breaks, food, architecture and beach days', idealStay: '3–4 nights', bestMonths: 'April–June and September–October', airportToCentre: 'Aerobús or metro, roughly 30–40 minutes' }, neighbourhoods: [{ name: 'Eixample', description: 'The easiest first base for architecture, transport and good restaurants.' }, { name: 'Gràcia', description: 'Village energy, independent bars and a more local rhythm.' }, { name: 'El Born', description: 'Lantern-lit lanes, design shops and late dinners near the Gothic Quarter.' }, { name: 'Barceloneta', description: 'Beach access and sea air, with more tourist noise.' }], eatDrink: 'Eat vermouth, bombas and seafood in El Born and Barceloneta, but book serious restaurants ahead and do not judge paella by a five-minute turnaround.', gettingThereAround: 'The airport is linked by Aerobús, metro and train. Inside the city, metro and walking cover most trips; use official taxis for late-night or luggage-heavy journeys.', whenToGo: 'Spring and early autumn give the best balance of warm days, lighter crowds and comfortable walking. July and August are hotter, busier and more expensive.', dayTrips: ['Montserrat for mountain views and the monastery.', 'Sitges for a slower beach day and a good train connection.', 'Girona for medieval streets, food and a different Catalan rhythm.'], faq: [{ question: 'How many days do I need in Barcelona?', answer: 'Three full days covers the major sights, a neighbourhood wander, a beach or mountain view and several good meals.' }, { question: 'Should I book Sagrada Família in advance?', answer: 'Yes. Timed tickets are the sensible choice, especially on weekends and during school holidays.' }, { question: 'Is Barcelona walkable?', answer: 'Yes, especially by neighbourhood, but use the metro for longer crossings and wear comfortable shoes.' }] },
  { name: 'Madrid', slug: 'madrid', country: 'Spain', countrySlug: 'spain', region: 'Central Spain', airport: 'MAD', image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1400&q=88', weather: '21° · Bright', weatherDetails: { temp: 21, condition: 'Bright', wind: '8 km/h', sunlight: '9 hours' }, highlights: 'Retiro · Literary Quarter · Malasaña', description: 'Madrid is a confident capital of grand boulevards, brilliant museums, neighbourhood tapas, and generous nightlife.', whyVisit: 'Madrid is for people who think dinner at ten is perfectly reasonable. Museums, parks and neighbourhood bars make it easy to build a day around your own appetite.', thingsToDo: ['Start at the Prado and walk into Retiro.', 'Tapas-hop through La Latina.', 'Watch sunset from a rooftop near Gran Vía.'], stayIn: 'Barrio de las Letras is central and atmospheric; Chueca has better late-night energy.', scamShield: 'Ignore unsolicited street games around major sights and keep your wallet in a front pocket.', hotels: [{ name: 'Literary Quarter stay', neighbourhood: 'Barrio de las Letras', description: 'I would choose this area for its walkability and excellent small bars. You are close to the big museums but never far from a quiet square.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Seville', slug: 'seville', country: 'Spain', countrySlug: 'spain', region: 'Andalusia', airport: 'SVQ', image: '/seville-plaza-espana.png', weather: '26° · Clear', weatherDetails: { temp: 26, condition: 'Clear', wind: '9 km/h', sunlight: '11 hours' }, highlights: 'Plaza de España · Triana · Alcázar', description: 'The passionate heart of flamenco, orange blossoms, and gothic architecture.', whyVisit: 'Seville completely shifts your sense of time. It is an intoxicating city built for long, sun-drenched afternoons, shaded orange-tree courtyards, and warm evenings spent lingering over small plates by the river. Walking through Santa Cruz feels like stepping onto a film set where the air smells faintly of jasmine and wood smoke. You quickly learn to slow down during the midday heat and stay out late when the plazas come alive with acoustic guitars and local chatter.', thingsToDo: ['Book your ticket for the Real Alcázar early and give yourself hours to wander the hidden tiled water gardens.', 'Rent a small wooden rowboat on Plaza de España before the afternoon tour crowds arrive.', 'Cross the old bridge into Triana across the river for authentic neighborhood tapas and local spirit.'], stayIn: 'Barrio Santa Cruz for romantic labyrinthine alleys, or El Arenal for a smooth riverfront balance.', scamShield: 'Politely wave away anyone offering a sprig of rosemary near the cathedral doors—it is a classic tip trap. Watch out for elevated terrace menu pricing right next to major monuments.', hotels: [{ name: 'Hotel Alfonso XIII', neighbourhood: 'Santa Cruz', description: 'Grand historic luxury situated right on the edge of the historic Santa Cruz quarter.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Bilbao', slug: 'bilbao', country: 'Spain', countrySlug: 'spain', region: 'Basque Country', airport: 'BIO', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=88', weather: '19° · Soft rain', weatherDetails: { temp: 19, condition: 'Soft rain', wind: '10 km/h', sunlight: '5 hours' }, highlights: 'Guggenheim · Casco Viejo · Pintxos', description: 'Bilbao is a compact northern powerhouse where modern art, green hills and inventive pintxos make a brilliant weekend.', whyVisit: 'Bilbao is a dream when the weather is doing something moody, which it often is. The Guggenheim, river walks and pintxos bars give you a full day without much planning.', thingsToDo: ['Give the Guggenheim a proper morning.', 'Order pintxos one bar at a time in Casco Viejo.', 'Take the Artxanda funicular for city views.'], stayIn: 'Abando is practical and polished; Casco Viejo is noisier but full of character.', scamShield: 'Check the final price before ordering at bar counters and ask what is included in a pintxo plate.', hotels: [{ name: 'Abando base', neighbourhood: 'Abando', description: 'I would stay in Abando for easy transport and a calmer night. It is close enough to the old town for spontaneous pintxos rounds.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Santander', slug: 'santander', country: 'Spain', countrySlug: 'spain', region: 'Cantabria', airport: 'SDR', image: '/santander-bay.png', weather: '18° · Coastal breeze', weatherDetails: { temp: 18, condition: 'Coastal breeze', wind: '16 km/h', sunlight: '6 hours' }, highlights: 'Magdalena · Sardinero · Bay walk', description: 'Santander curves around one of northern Spain’s prettiest bays, with elegant beaches, palace gardens and fresh seafood.', whyVisit: 'Santander is the place I send people who want a sea view without the resort theatrics. The bay walk is beautiful, and a cloudy afternoon somehow suits it.', thingsToDo: ['Walk the Magdalena Peninsula.', 'Swim or stroll at El Sardinero.', 'Order Cantabrian seafood near the harbour.'], stayIn: 'El Sardinero is best for sea air; Centro makes rainy-day dining easier.', scamShield: 'Use official beachside parking machines and check tide and weather before coastal walks.', hotels: [{ name: 'Sardinero stay', neighbourhood: 'El Sardinero', description: 'This is my choice for a slower, sea-facing visit. You trade some central convenience for beaches right outside the door.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Málaga', slug: 'malaga', country: 'Spain', countrySlug: 'spain', region: 'Costa del Sol', airport: 'AGP', image: '/malaga-port-alcazaba.png', weather: '26° · Clear', weatherDetails: { temp: 26, condition: 'Clear', wind: '9 km/h', sunlight: '10 hours' }, highlights: 'Muelle Uno · Alcazaba · Soho', description: 'Málaga brings together a palm-lined port, Roman and Moorish history, modern art and an easy Costa del Sol glow.', whyVisit: 'Málaga has grown up nicely without losing its appetite. I like the mix of Alcazaba mornings, market lunches and a sunset walk along Muelle Uno.', thingsToDo: ['Visit the Alcazaba before lunch.', 'Browse Atarazanas Market for local bites.', 'Walk Muelle Uno to La Malagueta at sunset.'], stayIn: 'Centro Histórico is the easiest base; La Malagueta is quieter and closer to the water.', scamShield: 'Check restaurant menus for service charges before sitting down and use official airport taxis.', hotels: [{ name: 'Centro Histórico stay', neighbourhood: 'Centro Histórico', description: 'I would stay in the centre for a first visit because the major sights are close and dinner is effortless. Bring earplugs if your room faces a lively lane.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Marbella', slug: 'marbella', country: 'Spain', countrySlug: 'spain', region: 'Costa del Sol', airport: 'AGP', image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1400&q=88', weather: '25° · Golden sun', weatherDetails: { temp: 25, condition: 'Golden sun', wind: '8 km/h', sunlight: '10 hours' }, highlights: 'Old Town · Golden Mile · Mountain views', description: 'Marbella is a polished Costa del Sol escape of whitewashed lanes, beach clubs, mountain views and long lunches.', whyVisit: 'Marbella is more than the marina postcard. My favourite days pair an early old-town wander with a long lunch and a swim away from the busiest beach clubs.', thingsToDo: ['See Plaza de los Naranjos early.', 'Walk the Golden Mile promenade.', 'Book a mountain or coastal lunch outside peak hours.'], stayIn: 'Old Town gives you character; the Golden Mile gives you resort polish and pools.', scamShield: 'Verify beach-club minimum spends and taxi prices before accepting a ride.', hotels: [{ name: 'Old Town base', neighbourhood: 'Casco Antiguo', description: 'I would choose the old town for atmosphere and evening wandering. It is a better fit if you prefer courtyards and restaurants to a giant resort complex.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Puerto Banús', slug: 'puerto-banus', country: 'Spain', countrySlug: 'spain', region: 'Costa del Sol', airport: 'AGP', image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?auto=format&fit=crop&w=1400&q=88', weather: '24° · Clear', weatherDetails: { temp: 24, condition: 'Clear', wind: '10 km/h', sunlight: '10 hours' }, highlights: 'Marina · Yachts · Milla de Oro', description: 'Puerto Banús is a glossy marina escape for yacht watching, palm-lined streets, designer boutiques and sunset dining.', whyVisit: 'Puerto Banús is unapologetically shiny, so I treat it like a people-watching day rather than pretend it is a secret village. The marina at dusk is genuinely fun.', thingsToDo: ['Walk the marina before the day-trippers arrive.', 'Compare the yachts over a slow coffee.', 'Take a taxi to quieter Nueva Andalucía for dinner.'], stayIn: 'Marina edge is spectacular; Nueva Andalucía is calmer and often easier at night.', scamShield: 'Confirm excursion inclusions and deposits before paying, especially for boat trips.', hotels: [{ name: 'Nueva Andalucía base', neighbourhood: 'Nueva Andalucía', description: 'I would sleep just back from the marina for quieter evenings and better value. You remain close enough to walk or take a short taxi when the lights come on.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Córdoba', slug: 'cordoba', country: 'Spain', countrySlug: 'spain', region: 'Andalusia', airport: 'SVQ', image: '/cordoba-mezquita-arches.png', weather: '27° · Dry heat', weatherDetails: { temp: 27, condition: 'Dry heat', wind: '7 km/h', sunlight: '11 hours' }, highlights: 'Mezquita · Roman Bridge · Patios', description: 'Córdoba rewards slow wandering through flower-filled patios, the Mezquita’s arches and the Roman Bridge at dusk.', whyVisit: 'Córdoba is best taken slowly, with shade breaks built into the plan. The Mezquita is extraordinary, but the quiet lanes and evening river light stay with me just as much.', thingsToDo: ['Enter the Mezquita at the first sensible slot.', 'Cross the Roman Bridge at sunset.', 'Look for open patios in the old quarter.'], stayIn: 'Judería puts you close to the Mezquita; Centro is easier for trains and restaurants.', scamShield: 'Buy monument tickets only through official channels and ignore anyone offering a shortcut queue.', hotels: [{ name: 'Judería stay', neighbourhood: 'Judería', description: 'I would stay in the old quarter for early access and atmospheric evening walks. Expect lanes rather than easy taxi drop-offs, which is part of the bargain.', priceBand: 'Check current rates', href: hotelLink }] },
  { name: 'Granada', slug: 'granada', country: 'Spain', countrySlug: 'spain', region: 'Andalusia', airport: 'GRX', image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alhambra%20and%20Sierra%20Nevada.jpg?width=1200', weather: '20° · Clear', weatherDetails: { temp: 20, condition: 'Clear', wind: '8 km/h', sunlight: '10 hours' }, highlights: 'Alhambra · Albaicín · Sierra Nevada', description: 'Dramatic Sierra Nevada backdrop, Moorish palaces, and free tapas culture.', whyVisit: 'Granada carries a heavy, spellbinding history that you can feel around every corner. Framed against the jagged, snow-capped peaks of the Sierra Nevada, it is one of the few places in Spain where the generous old tradition of free tapas with every drink is still alive and thriving. Strolling up through the white-washed lanes of the Albaicín while the sun sets behind the illuminated Alhambra is an experience that stays with you long after you leave.', thingsToDo: ['Secure your timed entry months in advance to explore the intricate Nasrid Palaces at the Alhambra.', 'Grab a drink at sunset on the terrace at Mirador de San Nicolás looking right across at the fortress.', 'Hop between lively neighborhood bars along Calle Navas for the city’s best free tapas pairings.'], stayIn: 'Albaicín for narrow cobbled hillside charm, or Centro for easy walking access to the main tapas strips.', scamShield: 'Only purchase Alhambra admission through the official patronato portal to avoid scam reselling sites. Keep your bag zipped and close in the crowded artisan lanes around the lower tea houses.', hotels: [{ name: 'Parador de Granada', neighbourhood: 'Alhambra', description: 'An extraordinary converted 15th-century monastery located right inside the actual Alhambra grounds.', priceBand: 'Check current rates', href: hotelLink }] },
  {
    name: 'Lisbon',
    slug: 'lisbon',
    country: 'Portugal',
    countrySlug: 'portugal',
    region: 'Lisbon',
    airport: 'LIS',
    image: '/lisbon-alfama-rooftops.jpg',
    imageData: {
      src: '/lisbon-alfama-rooftops.jpg',
      alt: 'Terracotta rooftops of Alfama descending toward the Tagus River, with the National Pantheon visible.',
      caption: 'Alfama rooftops and the Tagus River, viewed across Lisbon.',
      credit: 'Dale Cruse',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Alfama_Rooftops_and_Tagus_River_View,_Lisbon_(54733698959).jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    weather: '15° · Rain',
    weatherDetails: { temp: 15, condition: 'Moderate rain', wind: '11 km/h', sunlight: '6 hours' },
    highlights: 'Alfama · Chiado · Bairro Alto',
    description: 'Seven steep hills, clattering yellow trams, sun-bleached terracotta roofs, and cold natural wine poured over worn limestone cobblestones.',
    whyVisit: `There is an unmistakable, slow-burning magic to Lisbon that catches you completely off guard. Portugal’s coastal capital rises over seven dramatic hills above the Tagus estuary, where Atlantic air meets southern European sunshine. Its black-and-white calçada portuguesa pavements reflect the light across weathered Pombaline façades, while a quietly adventurous food and nightlife scene keeps the city looking forward.\n\nThe neighborhoods each have their own pace. Baixa is the elegant, geometric heart rebuilt after the 1755 earthquake, opening onto Praça do Comércio. Alfama climbs toward São Jorge Castle through whitewashed lanes, wrought-iron balconies and tiny tascas where fado still carries through the evening. West of the centre, Chiado and Bairro Alto mix old cafés and bookshops with bars that spill onto the streets after dark; further uphill, Príncipe Real is known for leafy gardens, independent shops and natural wine.\n\nLisbon is best measured in bicas, warm custard tarts and spontaneous pauses at its miradouros. Spend the day climbing the hills, riding a vintage Remodelado tram and watching sailboats cross the river. As dusk turns the rooftops amber, settle in for grilled sardines, garlic shrimp and a carafe of Vinho Verde.`,
    thingsToDo: [
      'Skip the long Belém pastry queue and stop at Manteigaria in Chiado or Time Out Market. Watch the pastries come out of the oven, then eat a warm pastel de nata with cinnamon.',
      'Take a drink to Miradouro da Senhora do Monte in Graça for a wide view over the castle, rooftops and Tagus as the light fades.',
      'Wander Alfama after 9:30 p.m. and look for a small tasca with live fado rather than booking a dinner-and-show package.',
    ],
    stayIn: 'Choose Chiado or the edge of Bairro Alto for a central base with historic streets, cafés and evening restaurants close by.',
    scamShield: `Around Rossio and Rua Augusta, people may offer “hash” or “weed” that is often just herbs or seasoning. Don’t engage; say “Não” and keep walking.\n\nConfirm a tuk-tuk’s total fare for everyone before you board. Some drivers may quote a low price and later claim it was per person; compare with a rideshare before agreeing.\n\nTram 28 can be crowded and targeted by pickpockets working in groups. Keep phones and wallets in zipped, secure pockets, especially while boarding.`,
    hotels: [{ name: 'Bairro Alto Hotel', neighbourhood: 'Chiado / Bairro Alto', description: 'An 18th-century palace conversion on Praça Luís de Camões, with Portuguese materials, carefully chosen antiques and a rooftop terrace overlooking the Tagus.', priceBand: 'Check current rates', href: hotelLink }],
    neighbourhoods: [
      { name: 'Baixa', description: 'The orderly, central district rebuilt after the 1755 earthquake, stretching from Praça do Comércio into the city centre.' },
      { name: 'Alfama', description: 'A steep medieval maze of lanes, tiled façades, balconies and traditional fado houses beneath São Jorge Castle.' },
      { name: 'Chiado & Bairro Alto', description: 'Historic cafés and bookshops by day, with lively bars and late-night street life after dark.' },
      { name: 'Príncipe Real', description: 'Leafy gardens, independent shops, concept stores and a growing natural-wine scene.' },
    ],
    eatDrink: 'Start with a bica and a pastel de nata dusted with cinnamon. For dinner, look for garlic shrimp, grilled sardines and local rice dishes; pair them with Vinho Verde or a glass from Dão or Alentejo.',
  },
  {
    name: 'Porto',
    slug: 'porto',
    country: 'Portugal',
    countrySlug: 'portugal',
    region: 'Northern Portugal',
    airport: 'OPO',
    image: '/porto-douro-bridge.png',
    weather: '18° · Atlantic breeze',
    weatherDetails: { temp: 18, condition: 'Atlantic breeze', wind: '16 km/h', sunlight: '6 hours' },
    highlights: 'Ribeira · Douro · Gaia',
    description: 'Moody granite towers, soaring double-decker iron bridges, Atlantic sea mist drifting up the gorge, and centuries-old wooden barrels holding dark tawny port.',
    whyVisit: `If Lisbon is Portugal’s extroverted, sun-drenched showstopper, Porto is its brooding, deeply romantic northern anchor. Perched along the steep, craggy banks of the Douro River gorge just a few miles before it empties into the wild Atlantic Ocean, Porto feels built to endure. The architecture here tells a story of proud maritime merchants, religious devotion, and heavy granite stonework, offset everywhere by dazzling expanses of blue-and-white azulejos that wrap churches, train stations, and public squares in intricate ceramic tapestries. There is a raw, melancholic beauty to Porto that commands you to slow your step and take in the city’s sensory details: the smell of woodsmoke and roasting chestnuts in the winter, the salty river breeze, and the low fog that rolls in from the sea to cloak the iron spans of the Dom Luís I Bridge.\n\nPorto’s heart beats across two distinct banks. On the northern side lies the historic Ribeira district, a UNESCO World Heritage maze of narrow, pastel-fronted medieval townhouses draped in laundry, cascading all the way down to the riverfront cobblestones where traditional wooden rabelo boats once delivered wine barrels from the upstream Douro Valley. Climb upward into the upper town and you hit the monumental core: the soaring Baroque bell tower of Torre dos Clérigos, the neo-Gothic splendor of Livraria Lello (famed for its sweeping crimson staircase), and the neoclassical grandeur of the Avenida dos Aliados. Yet cross the towering iron bridge to the southern bank, and you enter Vila Nova de Gaia. Strictly speaking a separate municipality, Gaia is where the magic of port wine comes to life—home to the grand lodge estates of Graham’s, Taylor’s, Sandeman, and Churchill’s, whose cavernous, cool cellars have aged sweet fortified vintages for over three centuries.\n\nPorto’s culinary scene matches its architectural weight: rich, unapologetic, and fiercely proud of local tradition. This is the birthplace of the Francesinha—a legendary, gut-busting sandwich of steak, smoked sausage, and ham smothered in melted cheese and a piping-hot, beer-infused tomato sauce. But alongside its beloved rustic tascas serving slow-braised octopus and salt-cod stews (Bacalhau à Gomes de Sá), modern Porto has cultivated a vibrant new culinary wave. World-class seafood straight from the nearby docks of Matosinhos pairs seamlessly with crisp, mineral-forward Douro white wines in converted warehouse bistros, proving that this ancient trading port is evolving on its own fiercely independent terms.`,
    thingsToDo: [
      'Taste aged Colheitas in the barrel rooms of Vila Nova de Gaia. Skip the quick tasting flight in a tourist gift shop and book a cellar tour at a historic lodge such as Graham’s 1890 Lodge or Taylor’s. Walk among massive oak vats (tonéis), then taste single-harvest tawnies aged for thirty years.',
      'Tackle an authentic Francesinha at a no-nonsense local haunt. Walk up to Café Santiago or Brasão Cervejaria, order one with a fried egg and a cold Super Bock, and dip the crispy fries into the spiced beer sauce.',
      'Make sunset at Jardim do Morro a ritual. Take the metro or walk across the top deck of the Dom Luís I Bridge to the terraced park in Gaia, where the evening light illuminates Ribeira across the river.',
    ],
    stayIn: 'Vila Nova de Gaia for a wine-focused luxury stay at The Yeatman, with a terrace looking across the Douro to Porto’s historic skyline.',
    scamShield: `The “Appetizer Ambush” at tascas: Small plates of bread, olives, sardine paste, and cured sheep cheese may arrive without being requested. They are not complimentary; if you do not want them, say “Não, obrigado” or leave them untouched.\n\nMarked-up river cruise hawking: Street brokers along Ribeira may ask €25–€30 for a “Six Bridges Boat Tour.” Buy from the official wooden ticket kiosks on the dockside promenade instead.\n\nMetro ticket validation: Porto’s metro uses yellow validators rather than turnstiles. Tap your Andante card before entering the platform; inspectors check tickets and may issue an immediate fine if it has not been validated.`,
    hotels: [{ name: 'The Yeatman', neighbourhood: 'Vila Nova de Gaia', description: 'A five-star wine hotel built into the Gaia hillside, with an infinity pool, a two-Michelin-star restaurant, and suites with terraces overlooking Porto across the Douro.', priceBand: 'Check current rates', href: hotelLink }],
    neighbourhoods: [
      { name: 'Ribeira', description: 'A UNESCO-listed riverside maze of medieval lanes, pastel façades and cobblestone quays beneath the Dom Luís I Bridge.' },
      { name: 'Baixa & Aliados', description: 'Porto’s monumental upper town, with Avenida dos Aliados, São Bento Station, Torre dos Clérigos and Livraria Lello.' },
      { name: 'Vila Nova de Gaia', description: 'Across the Douro, Gaia is home to the historic port lodges, riverfront cellars and Jardim do Morro.' },
      { name: 'Matosinhos', description: 'A nearby coastal district known for seafood restaurants and fresh fish from the docks.' },
    ],
    eatDrink: 'Order a Francesinha, Porto’s rich steak, smoked sausage and ham sandwich covered in melted cheese and beer-infused tomato sauce. Try slow-braised octopus and Bacalhau à Gomes de Sá, then look for seafood from Matosinhos paired with a crisp Douro white.',
  },
  {
    name: 'Sintra',
    slug: 'sintra',
    country: 'Portugal',
    countrySlug: 'portugal',
    region: 'Greater Lisbon',
    airport: 'LIS',
    image: '/sintra-pena-palace.png',
    imageData: { src: '/sintra-pena-palace.png', alt: 'Pena Palace rising above the misty, forested hills of Sintra, Portugal.', caption: 'Pena Palace and the cloud-wrapped Serra de Sintra.' },
    weather: '17° · Mountain mist',
    weatherDetails: { temp: 17, condition: 'Mountain mist', wind: '12 km/h', sunlight: '6 hours' },
    highlights: 'Pena Palace · Regaleira · Monserrate',
    description: 'Fairytale turrets, mystical initiation wells, dense moss-covered granite forests, and romantic Atlantic sea mist that cools the soul.',
    whyVisit: `Just forty minutes west of Lisbon, the serrated peaks of the Serra de Sintra rise dramatically out of the surrounding coastal plain, creating a cool, cloud-catching microclimate that feels like an entirely different realm. While the capital swelters in the heat of midsummer, Sintra remains draped in ethereal fog, morning dew, and the scent of wild pine and eucalyptus. It was this natural insulation that led Portuguese royalty and 19th-century European aristocrats to turn Sintra into their premier summer playground, constructing whimsical, boundary-pushing retreats that earned the entire cultural landscape UNESCO World Heritage status. Lord Byron famously captured its intoxicating, dreamlike atmosphere in Childe Harold’s Pilgrimage, calling it a “glorious Eden” where beauty and melancholy intertwine.\n\nThe landscape is essentially an open-air exhibition of Romantic architecture, where eccentric visionaries let their imaginations run completely wild. Crowning the highest rocky crag sits the Pena Palace (Palácio Nacional da Pena), the masterpiece of King Ferdinand II. With its candy-colored facades painted in vivid canary yellow, terracotta red, and pastel violet, its neo-Manueline stonework, Moorish keyhole arches, and gargoyles glaring out into the Atlantic fog, it looks like a storybook castle materialized out of sheer fantasy. Down in the valley, the Palácio Nacional de Sintra dominates the historic village with its twin conical white chimneys, serving as the oldest surviving medieval royal palace in Portugal, adorned with rare Mudéjar geometric tiles.\n\nYet Sintra’s true soul lies hidden in its lush, moisture-rich botanical groves and esoteric gardens. At Quinta da Regaleira, wealthy eccentric António Augusto Carvalho Monteiro constructed an architectural labyrinth steeped in alchemy, Freemasonry, and Knights Templar mythology—complete with hidden grottos, underground tunnels, and the world-famous Initiatic Well. Further west, the Palace of Monserrate showcases stunning Gothic-Indian lattice domes surrounded by botanical collections gathered from five continents. While most day-trippers rush through the highlights in a chaotic four-hour dash from Lisbon, those who linger overnight or visit at the margins of the day discover a serene, quiet wonderland where the silence of the forest is broken only by mountain birds and the rustle of leaves in the Atlantic breeze.`,
    thingsToDo: [
      'Book the first available entry slot at Pena Palace in advance. Arrive early to explore the colorful battlements and Queen’s Terrace before the busiest tour groups arrive.',
      'Descend the Initiatic Well at Quinta da Regaleira and follow the underground passages, hidden grottos, and garden paths back into the light.',
      'Seek a quieter afternoon at Monserrate Estate. Wander among tree ferns, agaves, and bamboo, then explore the restored arabesque arches of the palace.',
    ],
    stayIn: 'Stay in Sintra’s historic centre for walkable access, or choose Tivoli Palácio de Seteais for a heritage-palace experience near the Moorish Castle.',
    scamShield: `The “Mountain is Closed” station hustle: Some drivers outside Sintra station may insist palace roads are closed to pedestrians or that buses have a three-hour wait, then offer private jeep tours. Check official bus information or use a licensed taxi or rideshare instead.\n\nPena Palace interior line trap: Palace interiors use timed entry slots and queues can be slow. If the state-room line is backed up, enjoy the exterior terraces, chapel, and grounds of Pena Park.\n\nOn-site ticket booth sellouts: Sintra’s main monuments enforce daily visitor limits. Book through the official Parques de Sintra website before leaving Lisbon rather than relying on tickets at the gate.`,
    hotels: [{ name: 'Tivoli Palácio de Seteais', neighbourhood: 'São Martinho', description: 'An 18th-century neoclassical palace hotel with frescoed rooms, formal gardens, and views toward the Moorish Castle above Sintra.', priceBand: 'Check current rates', href: hotelLink }],
  },
  {
    name: 'Madeira',
    slug: 'madeira',
    country: 'Portugal',
    countrySlug: 'portugal',
    region: 'Madeira',
    airport: 'FNC',
    image: '/madeira-pico-clouds.png',
    imageData: { src: '/madeira-pico-clouds.png', alt: 'A rugged volcanic ridge of Madeira rising above a sea of clouds at sunrise.', caption: 'Sunrise above the clouds on Madeira’s central mountain ridge.' },
    weather: '21° · Subtropical breeze',
    weatherDetails: { temp: 21, condition: 'Subtropical breeze', wind: '14 km/h', sunlight: '8 hours' },
    highlights: 'Funchal · Levadas · Pico do Arieiro',
    description: 'Jagged emerald peaks punching through white cloud seas, roaring Atlantic breakers, century-old levada canals, and sub-tropical garden cliffs.',
    whyVisit: `Anchored nearly 600 miles off the southwest coast of mainland Europe in the open Atlantic Ocean, Madeira is an autonomous Portuguese archipelago formed by ancient volcanic fury. Known as the “Island of Eternal Spring” and the “Floating Garden of the Atlantic,” this mountainous sanctuary rises with staggering verticality straight out of the seabed. It is an island of wild microclimates: you can be standing in warm, subtropical sunshine beside banana plantations along the southern coast in Funchal, and forty minutes later be wrapped in a rain jacket walking through a primeval, fog-draped cloud forest high in the central mountain massif. This immense geological diversity gives Madeira an adventurous, untamed spirit that feels more akin to Hawaii or the Azores than mainland Europe.\n\nThe island’s cultural and logistical nerve center is Funchal, an elegant, amphitheater-shaped coastal city that sweeps from a deep natural harbor up into lush, terraced hillsides. Its historic core is laced with black basalt stone streets, grand manor houses (quintas), and the vibrant Mercado dos Lavradores, overflowing with tropical passionfruit varieties, bird-of-paradise flowers, and massive black scabbardfish. Yet Madeira’s greatest legacy is its engineering marvel: the levadas. Dating back to the 16th century, this ingenious 1,300-mile network of hand-carved stone water channels was chiseled across sheer cliff faces to carry mountain rainwater from the wet north to the agricultural south. Today, the maintenance paths beside these canals serve as one of the world’s most spectacular hiking systems, guiding walkers behind waterfalls, through hand-hewn rock tunnels, and into deep, ancient valleys.\n\nVenturing into Madeira’s rugged interior reveals its UNESCO-protected Laurisilva Forest—a prehistoric laurel woodland that covered much of Southern Europe millions of years ago. At Fanal, centuries-old Ocotea foetens trees twist into ghostly, moss-draped silhouettes against shifting mountain mists. Out on the coasts, the power of the ocean takes over: at Porto Moniz, waves crash over black volcanic basalt reefs into crystal-clear natural swimming pools, while sheer sea cliffs like Cabo Girão plunge over 1,900 feet directly into the foaming sea below. Paired with succulent skewers of garlic-and-bay-leaf beef (espetada), flat sweet-potato bread (bolo do caco), and rich, fortified Madeira wines that have aged in oak for decades, Madeira offers an intoxicating mix of raw Atlantic wilderness and Old World island sophistication.`,
    thingsToDo: [
      'Watch the sunrise above a sea of clouds at Pico do Arieiro. Arrive before dawn to see the sun turn the volcanic ridges gold, then take the high-mountain trail toward Pico Ruivo if conditions allow.',
      'Swim in the volcanic saltwater pools of Porto Moniz. Watch Atlantic swells break against the basalt barriers while you relax in the protected natural pools.',
      'Walk among the ancient trees of Fanal Forest. Visit when high-altitude fog rolls through the laurel forest for an atmospheric look at its moss-covered, centuries-old trees.',
    ],
    stayIn: 'Funchal is the easiest base for restaurants and island transport; choose Belmond Reid’s Palace for a historic clifftop stay above the bay.',
    scamShield: `The Mercado dos Lavradores fruit sampler: Before accepting samples or buying tropical fruit, check the exact price per kilogram. Some market prices can be very high; supermarkets and roadside stalls are alternatives.\n\nUnlicensed levada excursion vans: Verify that guided mountain and levada operators hold an official RNAT license. Mountain weather changes quickly, so check conditions and safety arrangements before setting out.\n\nThe Funchal toboggan tip pressure: Tips for the Monte wicker toboggan ride are optional. Check the official ride price beforehand and do not feel pressured to add a large cash tip.`,
    hotels: [{ name: 'Belmond Reid’s Palace', neighbourhood: 'Funchal', description: 'A historic hotel on a rocky promontory above Funchal Bay, with subtropical gardens, cliffside saltwater pools, ocean access, and a sea-view terrace.', priceBand: 'Check current rates', href: hotelLink }],
    eatDrink: 'Try espetada, beef skewered with garlic and bay leaf, alongside bolo do caco, a sweet-potato flatbread. Pair them with a glass of Madeira wine.',
  },
  {
    name: 'Algarve',
    slug: 'algarve',
    country: 'Portugal',
    countrySlug: 'portugal',
    region: 'Southern Portugal',
    airport: 'FAO',
    image: '/algarve-golden-cliffs.png',
    imageData: { src: '/algarve-golden-cliffs.png', alt: 'Golden limestone cliffs and a turquoise cove along Portugal’s Algarve coast.', caption: 'The Algarve’s ochre cliffs and sheltered Atlantic coves.' },
    weather: '24° · Coastal sun',
    weatherDetails: { temp: 24, condition: 'Coastal sun', wind: '12 km/h', sunlight: '10 hours' },
    highlights: 'Lagos · Benagil · Tavira',
    description: 'Sun-bleached ochre limestone cliffs, golden hidden sea coves, fragrant orange groves, and the aroma of fresh sardines sizzling over open beachside charcoal.',
    whyVisit: `Stretching along Portugal’s southernmost Atlantic edge, the Algarve is a sun-drenched coastal wonderland that has captivated sea-farers, poets, and travelers for millennia. Blessed with more than 300 days of sunshine a year, this dramatic shoreline is defined by its striking contrast of colors: golden ochre and amber limestone cliffs plunging into vivid turquoise waters, punctuated by miles of powdery sand beaches and sheltered coves. While parts of the central strip succumbed to high-density resort development in the 1980s, the discerning traveler who steps off the well-trodden package-tour route discovers an authentic, deeply traditional maritime region of whitewashed fishing hamlets, wild clifftop trails, and protected coastal lagoons.\n\nThe Algarve naturally divides into distinct coastal experiences. To the west lies the Barlavento, where the dramatic geology takes center stage. Here, around towns like Lagos and Carvoeiro, wind and Atlantic tides have sculpted the soft calcarenite cliffs into a fantastical playground of sea stacks, natural bridges, collapsed sinkholes, and cathedral-like grottos—most famously exemplified by the sea arches of Ponta da Piedade and the domed skylight of Benagil Cave. Further west still lies Sagres and Cabo de São Vicente—the southwesternmost tip of continental Europe, historically regarded as the “End of the Known World.” Here, the manicured resort lawns give way to gale-swept heathlands, towering vertical headlands, and powerful ocean rollers that draw surfers from around the globe.\n\nTo the east, the Algarve shifts into the gentle, tranquil waters of the Sotavento and the protected barrier islands of the Ria Formosa Natural Park. Towns like Tavira and Olhão retain their genuine Portuguese rhythm, defined by Moorish-influenced lattice doors, tiled riverside squares, and thriving morning fish markets where fishermen unload deep-sea red prawns, sea bass, and clams. Dining across the Algarve is an ode to the Atlantic: copper cataplana pots steaming with seafood stew, tender octopus roasted with sweet potatoes, and carafes of crisp local white wine enjoyed at barefoot wooden beach shacks (restaurantes de praia). When the late-afternoon sun hits the golden cliffs, turning the limestone fiery orange against the Atlantic deep blue, the Algarve reveals itself as one of the most magnificent coastal corridors in all of Europe.`,
    thingsToDo: [
      'Hike the Seven Hanging Valleys Trail (Sete Vales Suspensos) between Praia da Marinha and Praia de Vale Centeanes. The clifftop route passes sinkholes, hidden beaches, and wild juniper above the turquoise sea.',
      'Go early to the Benagil and Marinha sea caves by kayak or with a certified local guide. Avoid the busiest hours and follow current marine-safety rules.',
      'Feast on a shellfish cataplana in Ferragudo. Choose a harbor-side table and order the seafood stew traditionally steamed in a clam-shaped copper pot.',
    ],
    stayIn: 'Choose Lagos or Carvoeiro for the western cliffs and coastal trails, or Tavira for a quieter eastern Algarve base. For a luxury clifftop stay, consider Vila Vita Parc in Porches.',
    scamShield: `Unlicensed Benagil cave boat promoters: Book cave trips with verified operators at established beach or marina ticket points. Check that the boat is licensed and has appropriate safety equipment; access rules can change with sea conditions.\n\nFaro Airport car-rental damage disputes: Photograph or film the car’s exterior, tires, and windscreen at pick-up in good light, and keep the rental condition report.\n\nThe “fresh fish” weighing deception: Fish prices are often listed per kilogram rather than per portion. Confirm the weight and total price before the fish is prepared.`,
    hotels: [{ name: 'Vila Vita Parc Resort & Spa', neighbourhood: 'Porches', description: 'A clifftop resort estate with gardens, access to secluded coves, Moorish-inspired architecture, and the two-Michelin-starred restaurant Ocean.', priceBand: 'Check current rates', href: hotelLink }],
    eatDrink: 'Look for seafood cataplana, octopus with sweet potatoes, and fresh sardines grilled over charcoal. Pair a long beachside lunch with a crisp local white wine.',
    neighbourhoods: [
      { name: 'Lagos & the western coast', description: 'A lively base for Ponta da Piedade, sea caves, beaches, and clifftop walks.' },
      { name: 'Carvoeiro & Porches', description: 'Central Algarve scenery, hidden coves, and access to the Seven Hanging Valleys Trail.' },
      { name: 'Tavira & the eastern Algarve', description: 'A calmer coastal rhythm, tiled squares, fish markets, and the Ria Formosa barrier islands.' },
      { name: 'Sagres', description: 'A rugged, wind-swept corner of the Algarve known for dramatic headlands and surfing.' },
    ],
  },
  {
    name: 'Rome',
    slug: 'rome',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Central Italy',
    airport: 'FCO',
    image: '/rome-colosseum.jpg',
    imageData: {
      src: '/rome-colosseum.jpg',
      alt: 'The Colosseum illuminated against a deep blue evening sky in Rome.',
      caption: 'The Colosseum glows at dusk in the heart of Rome.',
      credit: 'Diliff via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Colosseum_in_Rome,_Italy_-_April_2007.jpg',
      license: 'CC BY-SA 2.5',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
    },
    weather: '14° · Mild',
    weatherDetails: { temp: 14, condition: 'Mild', wind: '10 km/h', sunlight: '9 hours' },
    highlights: 'Centro Storico · Trastevere · Testaccio',
    description: 'Travertine glowing at golden hour, vintage Vespas, guanciale sizzling in cast iron and Baroque fountains around every corner.',
    whyVisit: `Rome does not reveal itself in orderly museum galleries; it is a chaotic, layered, living open-air theater where three thousand years of civilization are stacked haphazardly on top of one another. The Eternal City demands that you surrender your itinerary and walk. One moment you are dodging morning traffic along a sleek modern boulevard; the next, you turn down a cobblestone alley (vicolo) and find yourself staring into the sunken ruins of Republican-era temples or listening to the echo of church bells cascading from a Baroque dome designed by Borromini. Rome has a heavy, cinematic weight, yet its daily rhythm is remarkably intimate, anchored by local neighborhood piazzas where grandmothers chat from window sills and neighborhood baristas remember your morning espresso order to the second.

The Colosseum and Roman Forum at first light. Skip the chaotic midday tour groups. Walk along the Via dei Fori Imperiali right at sunrise (around 6:30 AM). With the morning mist rising through the ancient pine trees and the light turning the travertine arches of the Colosseum deep amber, you'll have the monumental heart of ancient Rome to yourself.

The Testaccio food pilgrimage. Take the metro to Piramide and head into the residential neighborhood of Testaccio. Eat slow-simmered tripe (trippa alla romana) or rigatoni con la pajata at Checchino dal 1887, then grab a panino stuffed with braised beef brisket (allesso di scottona) inside the Testaccio Market.

Midnight silence at the Pantheon. Walk through the Centro Storico after midnight when the restaurant terraces have closed and the tour groups have vanished. Stand in the center of Piazza della Rotonda beneath the floodlit granite columns of the Pantheon, listening only to the trickle of the central fountain.`,
    thingsToDo: [
      'Watch the Colosseum glow at sunrise.',
      'Eat your way through Testaccio.',
      'Stand alone at the Pantheon after midnight.',
    ],
    stayIn: 'Portrait Roma sits above Via Condotti, steps from the Spanish Steps, which keeps you central but quiet.',
    scamShield: `The "Gladiator" Photo Shakedown: Outside the Colosseum and Roman Forum, men dressed in cheap gladiator armor will offer plastic swords and jump into your vacation photos. The second the shutter clicks, they will surround you demanding €20–€50 per person. Do not engage, and never hand them your camera.

The Unmarked Seafood Trap: Traditional trattorias displaying fresh fish on ice often list prices per 100 grams (etto), not per portion. Always have the waiter weigh the fish and write down the total in euros before it goes to the grill, to avoid a surprise €140 pasta bill.

The "Dropped Ring" & Friendship Bracelet Hustle: Near the Colosseum and Spanish Steps, people will claim you dropped a gold ring, or try to tie a "free" braided thread onto your wrist. Pull your hand back immediately with a firm "No"; if they tie it, they will block you until you hand over cash.`,
    hotels: [{ name: 'Portrait Roma', neighbourhood: 'Via Condotti · Spanish Steps', description: 'Tucked quietly above the luxury boutiques of Via Condotti, just steps from the Spanish Steps. With only 14 opulent suites, bespoke Italian mid-century furniture and a private rooftop terrace overlooking the Trinità dei Monti, it offers absolute seclusion in the monumental heart of Rome.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'History, food and first-time Italy', idealStay: '3-4 days', bestMonths: 'April-June, September-October', airportToCentre: 'About 30 minutes by Leonardo Express train from FCO to Termini' },
    neighbourhoods: [
      { name: 'Centro Storico', description: "Home to the Pantheon, Piazza Navona and Campo de' Fiori, where narrow Renaissance corridors open suddenly into sunlit piazzas anchored by Bernini's marble waterworks." },
      { name: 'Trastevere', description: 'Tucked beneath the Janiculum Hill. The main thoroughfares can feel tourist-heavy at dusk, but the quiet side-streets reveal medieval archways draped in wild ivy and family-run trattorias with handwritten seasonal menus.' },
      { name: 'Monti', description: "Rome's first bohemian quarter, just east of the Colosseum, packed with independent vintage shops, artisan jewelers and natural wine bars crowded with young Romans on the curb of Piazza della Madonna dei Monti." },
      { name: 'Testaccio', description: 'The historic working-class butcher district and culinary engine of the capital, where traditional Roman offal recipes and the stalls at Mercato Testaccio thrive without modern pretense.' },
    ],
    eatDrink: `What makes Rome truly unforgettable is its unapologetic devotion to pleasure. Days here are structured around simple, non-negotiable rituals: an early morning espresso consumed standing at a zinc bar counter, an afternoon gelato eaten while leaning against an ancient Roman wall, and a twilight passeggiata as the light turns from blinding white to a smoky, golden peach. When dinner finally arrives around 9:00 PM, dining is taken dead seriously. Creamy, peppery bowls of Cacio e Pepe, rich Carbonara laced with crispy cured pork jowl, and flash-fried Jewish-style artichokes (carciofi alla giudìa) are consumed alongside chilled carafes of Roman Castelli Romani white wine. Rome may be ancient, but its appetite for life is eternal.`,
    gettingThereAround: `Fiumicino (FCO) is the main international airport. The Leonardo Express runs non-stop to Termini in about 32 minutes, and the regional FL1 train is cheaper and stops at Trastevere and Ostiense. Ciampino (CIA) handles many low-cost flights and is linked to Termini by bus. Rome's centre is very walkable, and the metro (lines A, B and C) covers the rest: A for the Spanish Steps, B for the Colosseum and Piramide. Buy and validate your ticket before boarding. Use official white licensed taxis only, and keep bags zipped on crowded buses and metros.`,
    whenToGo: 'Spring (April-June) and early autumn (September-October) are the sweet spots: warm, long days and beautiful light. July and August are hot, often above 30°C, and crowded, and some family-run places close around Ferragosto (15 August). Winter is cooler and quieter, with shorter queues at the big sights and lower hotel rates, though Christmas and Easter are busy. In any season, book the Colosseum and Vatican Museums ahead.',
    dayTrips: [
      "Ostia Antica: the ruins of ancient Rome's port, about 30-40 minutes by train from Porta San Paolo.",
      "Tivoli: Villa d'Este's fountains and Hadrian's Villa, about an hour away.",
      'Frascati and the Castelli Romani: hill towns known for white wine and porchetta, about 30 minutes by train from Termini.',
      'Orvieto: a hilltop Umbrian town with a spectacular cathedral, about 75 minutes by train from Termini.',
    ],
    faq: [
      { question: 'What are the best things to do in Rome?', answer: 'Start with the Colosseum, Roman Forum and Pantheon, then balance them with slower pleasures: a food crawl through Testaccio, sunset in Trastevere and an early-morning walk before the crowds arrive.' },
      { question: "What are Rome's hidden gems?", answer: 'Head for the local corners: Testaccio for authentic Roman cooking, the side-streets of Monti for vintage shops and natural wine bars, and the quiet lanes of Trastevere away from the main thoroughfares.' },
      { question: 'How many days do you need in Rome?', answer: 'Three full days covers the headline sights at a comfortable pace. Four or five lets you add Testaccio, a day trip and slower meals.' },
      { question: 'Do I need to book the Colosseum and Vatican Museums in advance?', answer: 'Yes. Both sell out in busy seasons, so book timed tickets through the official sites several weeks ahead and avoid resellers who add large markups.' },
      { question: 'Where should first-timers stay in Rome?', answer: 'Centro Storico for walkability, Monti for a local feel near the Colosseum, Trastevere for lively evenings, and the Via Condotti area for quiet luxury.' },
      { question: 'Is Rome safe?', answer: 'Generally yes. The main risks are pickpockets and tourist scams around the Colosseum, Termini and the Spanish Steps. See the Scam Shield above.' },
      { question: 'Is tipping expected in Rome?', answer: 'Not really. A coperto (cover charge) is often added and service is sometimes included, so check the bill. Rounding up a little is fine.' },
      { question: 'Can I drink the tap water?', answer: 'Yes. Rome\'s tap water is safe, and the public drinking fountains (nasoni) are free.' },
    ],
  },
  {
    name: 'Florence',
    slug: 'florence',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Tuscany',
    airport: 'FLR',
    image: '/florence-cityscape.jpg',
    imageData: {
      src: '/florence-cityscape.jpg',
      alt: 'Florence viewed from Piazzale Michelangelo, with the Duomo rising above the city rooftops.',
      caption: 'Florence’s historic skyline and cathedral dome from Piazzale Michelangelo.',
      credit: 'Alessandro Bello via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Skyline_of_Florence_from_Piazzale_Michelangelo._Feb._2016.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    weather: '12° · Cool',
    weatherDetails: { temp: 12, condition: 'Cool', wind: '8 km/h', sunlight: '9 hours' },
    highlights: 'Duomo · Oltrarno · San Miniato',
    description: 'Tuscan leather and woodsmoke, terracotta rooftops against the Apennine hills and Chianti passed through medieval wine windows.',
    whyVisit: `Florence is an architectural jewel box where the Renaissance was quite literally hammered into existence. Compact, pedestrian-friendly and breathtakingly concentrated, this Tuscan capital feels less like a modern metropolis and more like a preserved 15th-century kingdom of stone, marble and frescoed plaster. Set inside a natural amphitheater formed by the Tuscan hills and bisected by the slow-moving Arno River, Florence is dominated at every turn by the colossal terracotta-tiled cupola of Brunelleschi's Duomo (Santa Maria del Fiore). The scale of the city's artistic achievements, from Michelangelo's David at the Accademia to the Botticelli masterpieces hanging inside the Uffizi Gallery, is so staggering that it famously induced vertigo in the French writer Stendhal.

Sunset from the marble terrace of San Miniato al Monte. Ditch the overcrowded, beer-can-strewn steps of Piazzale Michelangelo. Walk fifteen minutes further uphill to the 1,000-year-old Romanesque basilica of San Miniato al Monte. Stand against the marble balustrade as the sun dips behind the Tuscan hills, illuminating the entire red-roofed panorama of Florence in dusky pink.

The "Buchetta del Vino" (wine window) crawl in Oltrarno. Hunt down the tiny arched wooden hatches carved into the stone facades of Renaissance palaces (historically used during plagues to sell wine without contact). Knock on the shutter at Babae, order a glass of Chianti, and have it handed to you directly onto the cobblestone street.

The Oltrarno artisan studio trail. Spend a morning wandering the backstreets around Piazza Santo Spirito (like Via Maggio and Via dei Serragli). Duck into working bottegas to watch master artisans hand-marbling Italian paper, carving antique gilded picture frames or tailoring custom leather shoes.`,
    thingsToDo: [
      'Watch sunset from San Miniato al Monte.',
      'Sip Chianti through a Florentine wine window.',
      'Wander the Oltrarno artisan studios.',
    ],
    stayIn: 'Portrait Firenze sits right on the Arno, with panoramic views of the Ponte Vecchio.',
    scamShield: `The Fake San Lorenzo Leather Stalls: Many open-air stalls in the San Lorenzo market sell synthetic bags stamped "Genuine Italian Leather" from overseas factories. To spot real Tuscan leather, smell it (it should smell rich and earthy, not like chemical glue), check for unfinished raw edges, and shop at verified workshops like the Scuola del Cuoio behind Santa Croce.

The "Seated Café Surcharge": Ordering an espresso or pastry standing at the bar costs a fraction of the price of sitting at an outdoor table on Piazza della Signoria or Piazza del Duomo. Always check the table-service price list before you sit down.

Pickpockets: Crowded spots such as the Duomo, the Ponte Vecchio and Santa Maria Novella station are favorite hunting grounds. Keep valuables in a front pocket or a zipped bag.`,
    hotels: [{ name: 'Portrait Firenze', neighbourhood: 'Arno riverfront · Ponte Vecchio', description: "Part of the Lungarno Collection owned by the Ferragamo family, this ultra-chic boutique hotel sits directly on the banks of the Arno, with panoramic views of the historic Ponte Vecchio. Featuring 1950s haute couture photography, private butler service and bespoke Italian mid-century furniture, it is Florence's finest address.", priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Art, Tuscan food and slow evenings', idealStay: '2-3 days', bestMonths: 'April-June, September-October', airportToCentre: 'About 20 minutes by taxi or airport shuttle bus from FLR' },
    neighbourhoods: [
      { name: 'San Marco and San Lorenzo', description: 'The northern bank of the Arno, where the grand Medici palaces sit alongside lively morning produce and tripe markets.' },
      { name: "Via de' Tornabuoni and the west", description: 'Elegant pedestrian avenues that showcase the peak of modern Italian high fashion.' },
      { name: 'Oltrarno (Santo Spirito and San Frediano)', description: 'Cross the shop-lined Ponte Vecchio to find the living soul of Florence. Intimate piazzas are shaded by leafy trees, and narrow medieval alleys echo with the sound of chisels, wood lathes and hammers from family workshops where bookbinders, goldsmiths and leatherworkers have passed down their crafts for generations.' },
    ],
    eatDrink: `Dining in Florence is an earthy, carnivore-centric celebration of the surrounding Tuscan countryside. Florentines have zero patience for dainty culinary minimalism; they honor massive, bone-in steaks (Bistecca alla Fiorentina) sliced thick, seasoned only with coarse sea salt, rosemary and peppery extra virgin olive oil, and seared rare over charcoal. Street food here is ancient and unapologetic: the legendary panino con il lampredotto (slow-stewed cow stomach cooked in vegetable broth and slathered in spicy green herb sauce) is eaten standing at market corners with a glass of house red. In the evening, the city takes on a romantic, quiet glow as the day-trippers leave, opening the cobblestones to quiet night strolls along the Arno under warm amber streetlights.`,
    gettingThereAround: 'Florence airport (FLR) is small and close to the centre. Pisa (PSA) is the main alternative, with trains of about an hour to Santa Maria Novella station. High-speed trains from Rome take roughly 90 minutes. The historic centre is compact and walkable, and buses and trams are rarely needed. Do not drive into the ZTL (limited traffic zone): cameras issue heavy fines automatically, so park outside the centre.',
    whenToGo: 'Spring (April-June) and early autumn (September-October) are the best times: pleasant temperatures and golden light. July and August can be very hot and crowded, and some family-run restaurants close for part of August. Winter is cool and quiet, with shorter queues at the big museums, though Christmas and Easter are busy. In any season, book the Uffizi and the Accademia ahead.',
    dayTrips: [
      'Pisa: the Leaning Tower and Piazza dei Miracoli, about an hour by train.',
      'Siena: a medieval hill city with a shell-shaped main square, about 75 minutes by bus.',
      'Chianti wine country: vineyards and hill villages, best by tour or hire car.',
      'Lucca: a walled town you can cycle around, about 80 minutes by train.',
    ],
    faq: [
      { question: 'What are the best things to do in Florence?', answer: "See the Duomo, the Uffizi and Michelangelo's David at the Accademia, cross the Ponte Vecchio, then balance the big sights with sunset at San Miniato, a wine window and the Oltrarno workshops." },
      { question: "What are Florence's hidden gems?", answer: 'San Miniato al Monte, the artisan workshops of the Oltrarno and the tiny wine windows (buchette del vino) tucked into palace walls.' },
      { question: 'How many days do you need in Florence?', answer: 'Two full days covers the headline sights. Three adds the Oltrarno, San Miniato and a day trip.' },
      { question: 'Do I need to book the Uffizi and the Accademia in advance?', answer: 'Yes. Book timed tickets through the official sites ahead of time and avoid resellers who add large markups.' },
      { question: 'Where should first-timers stay in Florence?', answer: 'The historic centre for walkability, the Oltrarno for a quieter local feel, or near Santa Maria Novella station for easy transport.' },
      { question: 'Is Florence safe?', answer: 'Generally yes. The main risk is pickpocketing around the Duomo, the Ponte Vecchio and the station.' },
      { question: 'What should I eat in Florence?', answer: 'Bistecca alla Fiorentina, lampredotto sandwiches from market stalls, and ribollita (Tuscan bread soup).' },
      { question: 'Can I drive in central Florence?', answer: 'No. The centre is a ZTL (limited traffic zone) with automatic fines for unauthorised cars, so leave the car outside.' },
    ],
  },
  {
    name: 'Venice',
    slug: 'venice',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Veneto',
    airport: 'VCE',
    image: '/venice-grand-canal.jpg',
    imageData: {
      src: '/venice-grand-canal.jpg',
      alt: 'The Grand Canal at night, viewed from the Ponte degli Scalzi in Venice.',
      caption: 'The Grand Canal at night, seen from the Ponte degli Scalzi.',
      credit: 'Kallerna via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Grand_Canal_Ponte_degli_Scalzi.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    weather: 'Cool winters · humid summers',
    weatherDetails: { temp: 14, condition: 'Mild winters and humid summers', wind: 'Lagoon breezes', sunlight: 'Seasonal daylight' },
    highlights: 'Grand Canal · Cannaregio · Dorsoduro',
    description: 'A lagoon city of Gothic palazzi, quiet canals, cicchetti bars and water-bus rides that feel more like a ritual than a commute.',
    whyVisit: `There is no city on earth that defies reality quite like Venice. Rising from the silty waters of a shallow Adriatic lagoon, La Serenissima is an engineering and architectural wonder of small islands linked by stone bridges. Without cars or delivery trucks, the city moves to a watery rhythm: oars, vaporetti and footsteps crossing arched bridges. Venice is a sensory masterclass of Gothic palaces, Byzantine mosaics, shimmering lagoon light and narrow calli that defy any standard digital map.

To truly fall in love with Venice, leave the congested corridor between Santa Lucia station and Piazza San Marco for the quieter sestieri. Cannaregio, to the north, is home to the historic Jewish Ghetto and everyday Venetian life, with wine bars along Fondamenta della Misericordia. Dorsoduro offers an artistic sanctuary, including the Peggy Guggenheim Collection, independent ateliers and leafy courtyards. In Castello, around the historic Arsenale, laundry still hangs between brick townhouses and fishmongers work by the water.

Venice’s food culture follows the rhythms of the lagoon and the bacaro, a small wine tavern serving ombra (a glass of local wine) with cicchetti. Look for baccalà mantecato on polenta, sarde in saor and freshly made meatballs. Make it a canal-side crawl, moving from one counter to the next as the tide rolls in and amber lamps reflect on the water.`,
    thingsToDo: [
      'Take vaporetto Line 1 along the Grand Canal after dark for a slower look at the palazzi and lit waterfront.',
      'Start a cicchetti crawl around Fondamenta dei Ormesini and Fondamenta della Misericordia in Cannaregio.',
      'Cross to San Giorgio Maggiore and climb the bell tower for a view back toward the Doge’s Palace and San Marco basin.',
    ],
    stayIn: 'The Gritti Palace sits on the Grand Canal opposite Santa Maria della Salute, in a restored historic palazzo with a private canal entrance.',
    scamShield: `Seafood priced by weight: Some menus quote fish by 100 grams rather than by the whole portion. Ask for the exact total in writing before ordering.

Private water taxis: Use licensed operators and confirm the route, luggage charges and any evening supplement before boarding. Public vaporetti and scheduled airport boats are lower-cost alternatives.

Live-music supplements: Historic cafés around Piazza San Marco may list a separate music charge. Check the menu and cover terms before sitting down.`,
    hotels: [{ name: 'The Gritti Palace', neighbourhood: 'San Marco · Grand Canal', description: 'A landmark 15th-century palazzo overlooking the Grand Canal opposite Santa Maria della Salute, known for its restored interiors and private boat landing.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Canals, art, architecture and slow evenings', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'VCE: bus to Piazzale Roma or Alilaguna waterbus to lagoon stops' },
    neighbourhoods: [
      { name: 'Cannaregio', description: 'A lived-in northern sestiere with the historic Jewish Ghetto, quiet canals and bacari along Fondamenta della Misericordia.' },
      { name: 'Dorsoduro', description: 'An unhurried, art-filled district with the Peggy Guggenheim Collection, independent studios and quiet campo squares.' },
      { name: 'Castello', description: 'A residential eastern quarter around the Arsenale, where local markets and everyday Venetian life sit beyond the busiest sights.' },
      { name: 'San Marco', description: 'The grand, central district for the basilica, Doge’s Palace and classic lagoon views; expect the largest crowds.' },
    ],
    eatDrink: `Venetian food is best explored through its bacari: small, stand-up wine bars serving an ombra alongside cicchetti. Try baccalà mantecato on polenta, sweet-and-sour sarde in saor and fried meatballs. Make a progressive meal of it, stopping at several counters rather than settling into one long formal dinner.`,
    gettingThereAround: 'Venice Marco Polo Airport (VCE) is on the mainland. ATVO and ACTV buses connect to Piazzale Roma, while Alilaguna runs scheduled boats to lagoon stops. Venezia Santa Lucia station is directly on the historic island. Cars do not circulate through the historic centre; most visitors walk and use ACTV vaporetti for longer crossings.',
    whenToGo: 'April–June and September–October usually balance comfortable walking weather with fewer peak-summer crowds. Summer is warm, humid and busy; winter is cooler and damp, with quieter lanes. Check seasonal transport and opening times before booking island trips.',
    dayTrips: [
      'Murano: watch glassmaking and explore the island’s canals by vaporetto.',
      'Burano: see the brightly coloured houses and lace-making traditions; check boat frequency before going.',
      'Torcello: visit the lagoon’s quieter northern island and its historic basilica.',
      'Padua: an easy rail day trip for the Scrovegni Chapel and university quarter.',
    ],
    faq: [
      { question: 'How many days should I spend in Venice?', answer: 'Two full days cover the main sights and one quieter sestiere. Three days leaves time for the lagoon islands without rushing.' },
      { question: 'How do I get from Venice airport to the centre?', answer: 'From Marco Polo Airport (VCE), take a bus to Piazzale Roma or a scheduled Alilaguna boat to a lagoon stop. Choose by your hotel location and check current timetables.' },
      { question: 'Where should I stay in Venice?', answer: 'Cannaregio and Dorsoduro offer a calmer base; San Marco is closest to the headline sights but busier.' },
      { question: 'Do I need a car in Venice?', answer: 'No. The historic island is car-free for visitors; walk and use vaporetti or scheduled water transport.' },
      { question: 'What should I eat in Venice?', answer: 'Try cicchetti such as baccalà mantecato and sarde in saor, with an ombra at a local bacaro.' },
    ],
  },
  {
    name: 'Milan',
    slug: 'milan',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Lombardy',
    airport: 'MXP / LIN',
    image: '/milan-skyline.jpg',
    imageData: {
      src: '/milan-skyline.jpg',
      alt: 'Milan’s rooftops and contemporary skyline viewed from the Duomo terraces, with the Alps in the distance.',
      caption: 'The Milan skyline from the roof of the Duomo.',
      credit: 'Daniel Case via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Full_Milan_skyline_from_Duomo_roof.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    weather: 'Hot summers · cool damp winters',
    weatherDetails: { temp: 13, condition: 'Humid summers and cool winters', wind: 'Variable', sunlight: 'Seasonal daylight' },
    highlights: 'Duomo · Brera · Navigli',
    description: 'A high-energy city of Renaissance masterpieces, sleek design, aperitivo bars and polished, lived-in neighbourhoods.',
    whyVisit: `Milan is Italy’s dynamic powerhouse—a cosmopolitan metropolis shaped by fashion, design, finance and publishing. Yet behind its contemporary skyline and busy tram network are historic treasures tucked inside neoclassical palazzi, heavy wooden carriage doors and quiet courtyards.

The spiritual and architectural heart of the city is Piazza del Duomo, anchored by the Gothic cathedral built from pale Candoglia marble. Beside it, the glass-vaulted Galleria Vittorio Emanuele II is Milan’s “drawing room,” with historic cafés and heritage boutiques. Nearby Brera is an artistic quarter of galleries, perfume ateliers and leafy terraces; south of the centre, Navigli’s canals lead into the city’s lively evening scene.

Milan’s aperitivo is a daily ritual. Around early evening, bars fill for a Negroni Sbagliato or Campari Spritz with snacks, before dinner moves toward Lombard classics: saffron risotto, slow-braised ossobuco and cotoletta alla Milanese. It is a city where modern energy and historic grandeur sit comfortably side by side.`,
    thingsToDo: [
      'Walk the Duomo terraces among marble spires and statues; book the official ticket in advance.',
      'Order a Negroni Sbagliato at Bar Basso, the bar associated with the cocktail’s creation.',
      'Tour Villa Necchi Campiglio for 1930s architecture, period interiors and its garden retreat.',
    ],
    stayIn: 'Mandarin Oriental, Milan occupies interconnected historic palazzos in the Quadrilatero della Moda, with an intimate courtyard and the Michelin-starred Seta restaurant.',
    scamShield: `Unwanted “friendship” bracelets: Around busy central squares, decline unsolicited gifts and keep walking if someone tries to tie a thread around your wrist.

Ticket-machine “helpers”: At Milano Centrale, buy tickets through official machines, apps or staffed desks. Decline unsolicited assistance and keep your payment card and phone secure.

Galleria terrace pricing: Check the menu, service charge and table terms before sitting at a café terrace in the Galleria or around Piazza del Duomo.`,
    hotels: [{ name: 'Mandarin Oriental, Milan', neighbourhood: 'Quadrilatero della Moda', description: 'A refined stay across four connected historic palazzos, with interiors by Antonio Citterio and a tucked-away garden courtyard.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Design, fashion, art and aperitivo', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'MXP: Malpensa Express; LIN: M4 metro into the city' },
    neighbourhoods: [
      { name: 'Duomo and Centro Storico', description: 'The historic core for the cathedral, Galleria and major museums, with convenient metro connections.' },
      { name: 'Brera', description: 'An elegant, creative quarter of galleries, independent shops, cafés and narrow streets.' },
      { name: 'Navigli', description: 'Canalside bars, restaurants and evening energy; choose a side street if you prefer quieter nights.' },
      { name: 'Porta Venezia', description: 'A lively, well-connected neighbourhood with Liberty architecture, gardens and an easy link to Villa Necchi Campiglio.' },
    ],
    eatDrink: `Milan’s aperitivo hour pairs a Campari Spritz or Negroni Sbagliato with a spread of small bites. For dinner, look for saffron-infused risotto alla Milanese, ossobuco and the crisp, golden cotoletta alla Milanese. The city’s food reflects Lombardy’s richer, butter-forward cooking, best enjoyed without rushing the evening.`,
    gettingThereAround: 'Milan is served by Malpensa (MXP) and Linate (LIN), as well as Bergamo (BGY) for some routes. Malpensa Express trains connect MXP with Milano Centrale and Cadorna; M4 connects Linate with the metro network. The city’s metro, trams and walkable central districts make a car unnecessary. Check operator timetables for your arrival time.',
    whenToGo: 'April–June and September–October are comfortable for walking and outdoor dining. Summers can be hot and humid; winters are cool, damp and sometimes foggy. August is quieter as some local businesses close, while fashion and design event weeks bring extra demand.',
    dayTrips: [
      'Como: take the train north for a lakeside walk and onward boat connections.',
      'Bergamo: explore the walled Città Alta and its piazzas.',
      'Pavia: visit the historic university town and the Certosa di Pavia.',
      'Lake Maggiore: plan a longer day for lakeside towns and island ferries, checking seasonal schedules.',
    ],
    faq: [
      { question: 'How many days do you need in Milan?', answer: 'Two days cover the Duomo, Brera and an evening in Navigli. Add another day for museums, Villa Necchi Campiglio or a day trip.' },
      { question: 'Should I book the Last Supper in advance?', answer: 'Yes. Tickets are timed and capacity is limited; use the official booking channel and reserve as early as possible.' },
      { question: 'Which Milan airport is closest to the centre?', answer: 'Linate (LIN) is closest and linked by the M4 metro. Malpensa (MXP) has direct rail connections, and Bergamo (BGY) is another airport used by some airlines.' },
      { question: 'Where is a good area to stay in Milan?', answer: 'Brera suits a central, polished stay; Navigli is lively at night; Porta Venezia is well-connected and has a more residential feel.' },
      { question: 'What food is Milan known for?', answer: 'Try risotto alla Milanese, ossobuco, cotoletta alla Milanese and an aperitivo with a Negroni Sbagliato.' },
    ],
  },
  {
    name: 'Naples',
    slug: 'naples',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Campania',
    airport: 'NAP',
    image: '/naples-gulf-vesuvius.jpg',
    imageData: {
      src: '/naples-gulf-vesuvius.jpg',
      alt: 'The Port of Naples and Mount Vesuvius seen from Castel Sant’Elmo.',
      caption: 'Naples harbour, the Gulf and Vesuvius from Castel Sant’Elmo.',
      credit: 'Wolfgang Moroder via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Naples_from_the_Castello_Sant_Elmo_with_Abbazia_San_Martino_the_port_and_the_Vesuv.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    weather: 'Mild winters · hot summers',
    weatherDetails: { temp: 16, condition: 'Mild winters and hot summers', wind: 'Sea breezes', sunlight: 'Long summer days' },
    highlights: 'Spaccanapoli · Sansevero · Lungomare',
    description: 'Naples is a generous, volcanic seaport where ancient lanes, serious espresso, world-class pizza and Vesuvius share the same horizon.',
    whyVisit: `Naples is not for the faint of heart; it is intense, unfiltered and sensory in the best way. Founded by the Greeks as Neapolis, it is one of Europe’s oldest continuously inhabited cities, with layers of Roman ruins, medieval fortresses and Bourbon palaces set beside working neighbourhoods. Mount Vesuvius stands across the bay, a constant presence on the horizon.

The historic centre is bisected by Spaccanapoli, the straight Roman street that cuts through the old city. Here, scooters pass baroque chapels, fruit sellers call out their specials and artisans carve nativity figures along Via San Gregorio Armeno. To the west, the Spanish Quarters climb in a dense grid of lanes and murals; along the waterfront at Santa Lucia, the city opens onto sea views and Castel dell’Ovo.

Naples is inseparable from its food. Pizza is made with a soft, hand-stretched dough and baked at high heat; espresso is dark and concentrated, often paired with a warm sfogliatella. The city’s warmth is as memorable as its appetite, and meals are rarely hurried.`,
    thingsToDo: [
      'Try a classic Neapolitan pizza at a respected pizzeria in the historic centre or Mergellina; expect a queue at popular addresses.',
      'Book the Cappella Sansevero to see Giuseppe Sanmartino’s Veiled Christ, one of the city’s most remarkable marble sculptures.',
      'Stand at the marble counter of Gran Caffè Gambrinus for espresso and a fresh sfogliatella.',
    ],
    stayIn: 'Grand Hotel Vesuvio overlooks the Santa Lucia waterfront and the Gulf of Naples, with long-established grand-hotel service and a rooftop restaurant.',
    scamShield: `Street shell games: Avoid card or shell games around busy streets and stations. Crowds of apparent winners may be part of the setup, and pickpocketing can happen in the distraction.

Scooter bag snatches: Keep phones out of your hand near traffic and wear zipped bags crossbody on the pavement-facing side.

Airport taxis: Use official taxi ranks and ask for the published fixed fare (tariffa predeterminata) to your destination before departure. Confirm any supplements rather than accepting an unsolicited ride.`,
    hotels: [{ name: 'Grand Hotel Vesuvio', neighbourhood: 'Santa Lucia · waterfront', description: 'A historic seafront hotel overlooking the Gulf, with views toward Vesuvius and Capri and a rooftop restaurant.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Pizza, history, street life and day trips', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'NAP: Alibus connects the airport with Napoli Centrale and the port' },
    neighbourhoods: [
      { name: 'Centro Storico', description: 'A dense, walkable historic core of churches, workshops, markets and the Spaccanapoli route.' },
      { name: 'Quartieri Spagnoli', description: 'Steep, lively lanes west of the centre, known for street life, small trattorias and football murals.' },
      { name: 'Chiaia and Santa Lucia', description: 'A more polished waterfront base for seafront walks, cafés and views across the bay.' },
      { name: 'Vomero', description: 'A hilltop district reached by funicular, with broad views, quieter streets and Castel Sant’Elmo nearby.' },
    ],
    eatDrink: `Naples is the home of pizza, from a classic margherita to a folded street-food portafoglio. Pair it with a dark espresso and a warm sfogliatella riccia filled with sweet ricotta. For seafood, look toward the waterfront; in the historic centre, follow the neighbourhood trattorias rather than the most prominent tourist menus.`,
    gettingThereAround: 'Naples International Airport (NAP) is close to the city. The Alibus links the airport with Napoli Centrale at Piazza Garibaldi and the port; check the current operator timetable and ticket rules. Use the metro and funiculars for longer or uphill journeys. The historic centre is best explored on foot, with attention to scooters and uneven pavements.',
    whenToGo: 'April–June and September–October bring warm days without the height of summer heat. July and August are hot and busy; winter is comparatively mild but wetter. Spring and autumn also make day trips more comfortable, though ferries and archaeological-site schedules still vary.',
    dayTrips: [
      'Pompeii: spend a full day among the excavated Roman streets; check official opening and ticket information.',
      'Herculaneum: a smaller, exceptionally preserved archaeological site reachable by regional rail.',
      'Procida or Ischia: take a ferry from the port and check sailing times before setting out.',
      'Royal Palace of Caserta: visit the palace and gardens on a rail day trip.',
    ],
    faq: [
      { question: 'How many days do you need in Naples?', answer: 'Two full days give you time for the historic centre, a museum or waterfront walk, and the city’s food. Three or more allows a day trip.' },
      { question: 'How do I get from Naples airport to the centre?', answer: 'Take the Alibus to Napoli Centrale at Piazza Garibaldi or the port. Check the operator’s current stops, fares and schedule.' },
      { question: 'Is Naples a good base for Pompeii?', answer: 'Yes. Regional trains connect Naples with Pompeii and Herculaneum; check current service and site hours before planning.' },
      { question: 'Where should first-time visitors stay in Naples?', answer: 'Centro Storico is convenient for sights and food; Chiaia or Santa Lucia is calmer and closer to the waterfront.' },
      { question: 'What should I eat in Naples?', answer: 'Start with Neapolitan pizza, then try espresso and sfogliatella. Ask for the final price before ordering seafood sold by weight.' },
    ],
  },
  {
    name: 'Amalfi Coast',
    slug: 'amalfi-coast',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Campania',
    airport: 'NAP / QSR',
    image: '/amalfi-positano-dusk.jpg',
    imageData: {
      src: '/amalfi-positano-dusk.jpg',
      alt: 'Positano’s pastel houses stepping down the cliff to the sea at dusk.',
      caption: 'Positano at dusk on the Amalfi Coast.',
      credit: 'Eric Hossinger via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Positano_at_dusk,_Amalfi_Coast,_Italy.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    },
    weather: 'Coastal Mediterranean climate',
    weatherDetails: { temp: 17, condition: 'Mild winters and warm dry summers', wind: 'Sea breezes', sunlight: 'Long summer days' },
    highlights: 'Positano · Amalfi · Ravello',
    description: 'A cliff-hugging coastline of pastel villages, lemon terraces, sea routes and mountain paths, best explored slowly rather than by car.',
    whyVisit: `Suspended between the Tyrrhenian Sea and the Lattari Mountains, the Amalfi Coast is a UNESCO World Heritage landscape of dramatic cliffs, pastel villages and terraced lemon groves. Its coastal road winds around headlands and gorges, while stone stairways connect villages perched above the water.

The coast is a constellation of places rather than a single town. Positano tumbles down the hillside toward the beach; Amalfi’s cathedral recalls its maritime-republic history; and Ravello sits high above the shore, where gardens and sea views have inspired artists and writers. Smaller villages such as Praiano, Cetara and Minori offer a slower pace and their own local character.

The coastline is best appreciated from the water as well as the road. Take a boat when services are running, or choose a walking route with time for the climb. Meals are rooted in the sea and the surrounding countryside: fresh catch, pasta with clams and local white wines. At dusk, the cliffs, lemon groves and village lights make the coast feel wonderfully unhurried.`,
    thingsToDo: [
      'Hike the Path of the Gods from Bomerano toward Nocelle, checking trail conditions and transport before setting out.',
      'Take a licensed boat trip along the coast to see coves and cliffs from the water; confirm the itinerary and swimming stops.',
      'Walk Villa Cimbrone’s gardens in Ravello and visit the Terrace of Infinity during opening hours.',
    ],
    stayIn: 'Belmond Hotel Caruso is an 11th-century palazzo in Ravello, high above the coast, with historic interiors, terraced gardens and a celebrated infinity pool.',
    scamShield: `Peak-season buses: Coastal buses can fill and traffic can slow road journeys in summer. Check SITA Sud schedules and consider a scheduled ferry where routes and weather allow.

Private transfers: Book licensed NCC drivers through a reputable company in advance. Confirm the full fare, tolls, luggage and pickup point in writing.

Beach-club pricing: Ask for the full price list, including the exact row, before paying for loungers; rates can vary substantially by position and date.`,
    hotels: [{ name: 'Belmond Hotel Caruso', neighbourhood: 'Ravello', description: 'An 11th-century palace perched above the Mediterranean, with frescoed interiors, terraced gardens and an iconic infinity pool.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Coastal scenery, boat trips and hiking', idealStay: '3–5 days', bestMonths: 'May–June, September–early October', airportToCentre: 'Naples (NAP) is the main gateway; Salerno (QSR) may suit some routes. Continue by road, bus or ferry.' },
    neighbourhoods: [
      { name: 'Positano', description: 'A dramatic, vertical village with a beach, boutiques and postcard views; expect steep steps and high-season crowds.' },
      { name: 'Amalfi', description: 'The coast’s historic namesake, with a cathedral piazza, ferry connections and a central position for exploring nearby towns.' },
      { name: 'Ravello', description: 'A quieter hilltop base above the sea, known for historic gardens, cultural events and wide coastal views.' },
      { name: 'Praiano and the smaller villages', description: 'A slower alternative between the major centres, with local restaurants, sea views and access to walking routes.' },
    ],
    eatDrink: `Amalfi Coast cooking is built around the sea and nearby hills: grilled fish, handmade pasta with clams, sweet local tomatoes and citrus. Look for wines from the Costa d’Amalfi DOC and ask which seafood is local and in season. A long lunch with a view is part of the rhythm here, not a detour from it.`,
    gettingThereAround: 'The coast has no single central station or airport. Naples (NAP) is the main year-round air gateway; Salerno (QSR) can be convenient when flights align. From Naples, travel by road or connect by train to Salerno and onward by ferry when the route is operating. SITA Sud buses serve the coastal road, but summer traffic and full services can add time. Villages are steep and stair-heavy, so pack light and check seasonal timetables.',
    whenToGo: 'May–June and September–early October offer warm weather and a better balance of crowds and transport availability. July and August are the busiest months. In winter, the coast is quieter, but some hotels, restaurants and boat services reduce their schedules or close.',
    dayTrips: [
      'Capri: take a ferry from an operating coastal port and check seasonal sailing times.',
      'Pompeii: combine the coast with a visit to the excavated Roman city, allowing time for transfers.',
      'Salerno: explore the old town and waterfront, with rail connections for onward travel.',
      'Sorrento: use as a separate base or connect by seasonal ferry and road services, checking routes ahead.',
    ],
    faq: [
      { question: 'How many days do you need on the Amalfi Coast?', answer: 'Three days covers a couple of villages without rushing. Five gives you room for a boat trip, Ravello and a coastal walk.' },
      { question: 'Which town is the best base on the Amalfi Coast?', answer: 'Amalfi is central for transport, Positano is dramatic and lively, and Ravello is quieter and higher above the sea.' },
      { question: 'Do I need a car on the Amalfi Coast?', answer: 'Usually not. Buses and seasonal ferries connect many villages, while driving and parking can be difficult in peak season.' },
      { question: 'Which airport should I use for the Amalfi Coast?', answer: 'Naples (NAP) is the main year-round gateway. Check whether Salerno (QSR) has a suitable flight for your dates, then plan the onward connection.' },
      { question: 'When do ferries run on the Amalfi Coast?', answer: 'Routes and frequency vary by season, port and weather. Check the operator timetable close to travel and keep a road option in mind.' },
    ],
  },
  {
    name: 'Cinque Terre',
    slug: 'cinque-terre',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Liguria',
    airport: 'PSA / GOA',
    image: '/cinque-terre-manarola.jpg',
    imageData: {
      src: '/cinque-terre-manarola.jpg',
      alt: 'Manarola’s pastel houses clustered on a rocky Ligurian coastline, viewed across the sea.',
      caption: 'Manarola and the Cinque Terre coastline, photographed from Corniglia.',
      credit: 'Timothy A. Gonsalves via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:NW_Manarola_Cinque_Terre_Sep23_A7C_06713.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    weather: 'Coastal Mediterranean climate',
    weatherDetails: { temp: 18, condition: 'Mild coastal climate', wind: 'Sea breezes', sunlight: 'Long summer days' },
    highlights: 'Five villages · Coastal trails · Ligurian food',
    description: 'Candy-colored fishing hamlets stacked vertically on rugged Ligurian sea cliffs, dry-stone terraced vineyards dropping into deep turquoise waves, and crisp sips of chilled Sciacchetrà wine.',
    whyVisit: `Carved into the rugged sea cliffs of eastern Liguria, the Cinque Terre ("Five Lands") is a coastal national park where human grit and dramatic Mediterranean geology have coexisted for centuries. For hundreds of years, these five tiny fishing hamlets—Monterosso al Mare, Vernazza, Corniglia, Manarola, and Riomaggiore—were virtually cut off from the rest of Italy, accessible only by sea or by treacherous footpaths winding over the steep cliffs. To survive, generations of local farmers hand-built thousands of miles of dry-stone walls (muretti a secco), transforming sheer cliffs into fertile terraced vineyards that produce mineral-rich white wines. Today, connected by a scenic coastal rail line that tunnels through the rock, the Cinque Terre is one of the most recognizable and beloved landscapes in Europe.

Each of the five villages carries its own distinct personality. Monterosso al Mare is the largest and only town with a wide, sandy swimming beach lined with colorful umbrellas and an old town dominated by medieval defense towers. Vernazza, perhaps the most photographed, features a natural sheltered harbor wrapped in vibrant ochre and pink houses, crowned by the ruined stone watchtower of Castello Doria. Corniglia sits perched dramatically atop a 100-meter-high promontory with no direct harbor access, reached via a steep brick staircase of 382 steps (Lardarina), which shields it from the heaviest tour bus crowds. Manarola is a painter’s dream of pastel houses cascading down a razor-sharp cliff into a rocky swimming cove, while Riomaggiore anchors the southern tip with steep alleys that plunge directly into a narrow, dramatic boat inlet.

Because the Cinque Terre experiences intense midday crowds during peak season, the key to truly experiencing its magic lies in your timing. When the day-trippers depart on the evening trains back to Florence and Milan, the villages settle into an idyllic, authentic coastal silence. Dining here is deeply tied to the land and sea: fresh basil ground into vibrant Pesto alla Genovese served over handmade trofie pasta, tender Ligurian anchovies marinated in lemon juice and olive oil, and paper cones of crispy fried calamari eaten sitting directly on the seaside rocks as the waves crash below.`,
    thingsToDo: [
      'Sunset spritz on the rocks at Manarola. Buy a bottle of crisp local white wine (Cinque Terre DOC) and a slice of warm focaccia from a village bakery. Head down to the rocky harbor ledge of Manarola an hour before dusk. Sit on the rocks and watch the evening light illuminate the pastel facades of the village in brilliant fiery orange.',
      'Hike the high trail between Vernazza and Monterosso. While the famous lower Sentiero Azzurro (Blue Path) can be crowded, hiking the high mountain trails through olive groves, pine forests, and terraced lemon vineyards rewards you with breathtaking panoramic views of the sea without the foot traffic.',
      'Grab a "Cono di Frittura" in Riomaggiore. Stop at a street food hole-in-the-wall (like Tutti Fritti) in Riomaggiore. Order a steaming paper cone overflowing with flash-fried calamari, prawns, and local anchovies, spritz it with fresh lemon, and eat it while dangling your legs over the harbor boat ramp.',
    ],
    stayIn: 'La Torretta Lodge (Manarola) — An exceptional boutique retreat carved into the ancient village walls of Manarola. Featuring individually designed rooms adorned with contemporary art, panoramic sun terraces overlooking the sea, outdoor hot tubs, and personalized concierge service, it is the premier address in the Cinque Terre.',
    scamShield: `The Cinque Terre Card Validation Fine: If you purchase a physical Cinque Terre Train Card at the station rather than a digital ticket on your phone, you must stamp and validate it in the green machine on the platform before stepping onto the train. Rail inspectors patrol aggressively, and failure to validate results in an immediate, non-negotiable €50 on-the-spot fine.

The "Closed Trail" Guide Scam: Men near trailheads sometimes claim that hiking paths are closed or dangerous without hiring their private guided services. Trail statuses are managed officially by the Cinque Terre National Park; always check the official national park website or the info desk at the train station for real-time trail openings.

Fake "Handmade" Pesto Stalls: Outdoor souvenir stalls frequently sell jars of bright green pesto labeled "Authentic Ligurian" that are mass-produced with sunflower oil and cashews instead of genuine extra virgin olive oil and pine nuts. Look for the DOP certification on the label or buy fresh pesto from local specialty grocers (alimentari).`,
    hotels: [{ name: 'La Torretta Lodge', neighbourhood: 'Manarola · Cinque Terre', description: 'An exceptional boutique retreat carved into the ancient village walls, with art-filled rooms, sea-view terraces and outdoor hot tubs.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Coastal villages, hiking and Ligurian food', idealStay: '2–3 days', bestMonths: 'May–June, September–October', airportToCentre: 'Pisa (PSA) and Genoa (GOA) are the closest major airports; continue by rail and check current connections.' },
  },
  {
    name: 'Bologna',
    slug: 'bologna',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Emilia-Romagna',
    airport: 'BLQ',
    image: '/bologna-portico.jpg',
    imageData: {
      src: '/bologna-portico.jpg',
      alt: 'A long vaulted portico with a succession of arches in Bologna.',
      caption: 'Bologna’s porticoes, a defining feature of the city.',
      credit: 'Ввласенко via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Arcade_of_Sanctuary_of_the_Madonna_di_San_Luca,_Bologna,_Italy.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    weather: 'Continental · warm summers',
    weatherDetails: { temp: 15, condition: 'Four distinct seasons', wind: 'Generally light', sunlight: 'Sunny summers' },
    highlights: 'UNESCO porticoes · Quadrilatero · Tagliatelle al ragù',
    description: 'Endless terracotta porticoes, simmering cauldrons of slow-cooked meat ragù, buzzing university piazzas, and counters piled high with wafer-thin slices of sweet, silky mortadella.',
    whyVisit: `Bologna is affectionately known across Italy by three titles: La Dotta (The Learned, home to the oldest university in the Western world, founded in 1088), La Rossa (The Red, referring both to its sea of terracotta-tiled roofs and its historic anti-fascist political soul), and above all, La Grassa (The Fat)—a well-earned badge honoring its status as the undisputed gastronomic capital of Italy. While international crowds flock to Rome, Venice, and Florence, Bologna remains refreshingly grounded, authentic, and lived-in. It is an intellectual, creative city where ancient medieval brickwork meets a youthful, progressive energy generated by more than 80,000 university students who fill the historic center with vibrant life.

Bologna’s defining architectural feature is its breathtaking network of Porticoes—nearly 40 kilometers of covered arched walkways that line almost every street in the historic center, earning the entire city UNESCO World Heritage status. These porticoes act as an open-air living room, shielding pedestrians from summer sun and winter rain alike. At the city’s heart lies Piazza Maggiore, dominated by the grand, unfinished facade of the Basilica di San Petronio and the sensual bronze Fountain of Neptune. Rising dizzyingly above the city are the Two Towers (Due Torri)—Garisenda and Asinelli—medieval defensive towers built by rival noble families, leaning precariously over the red rooftops. Just steps from the main square lies the Quadrilatero, a vibrant medieval grid of narrow lanes that has served as the city’s open-air food market since Roman times.

Eating in Bologna is not an activity; it is a sacred cultural responsibility. This is the birthplace of Italy's greatest culinary treasures: Parmigiano Reggiano, Prosciutto di Parma, Aceto Balsamico Tradizionale di Modena, and Mortadella. Local sfogline (master pasta makers) still hand-roll paper-thin egg pasta dough using wooden rolling pins every morning. Traditional trattorias serve silky Tagliatelle al Ragù (never call it "spaghetti bolognese"—an abomination to any local), delicate hand-folded Tortellini in Brodo (pork-and-cheese-stewed pasta floating in rich capon broth), and Gramigna con Salsiccia. Dining here is deeply convivial, rich, and remarkably affordable compared to northern Italian capitals.`,
    thingsToDo: [
      'The morning food pilgrimage through the Quadrilatero. Wander the narrow medieval lanes of Via Drapperie and Via Pescherie Vecchie. Admire overflowing counters at historic grocers like Salumeria Simoni and A.F. Tamburini, ordering fresh mortadella sliced so thin it’s translucent, paired with aged chunks of Parmigiano Reggiano.',
      'Order authentic Tagliatelle al Ragù at a classic osteria. Book a table at a no-nonsense temple of Emilia-Romagna cuisine (like Trattoria di Via Serra or Osteria dell\'Orsa). Order fresh egg tagliatelle tossed in a rich, slow-simmered beef, pork, and wine ragù that has simmered for five hours.',
      'Walk the world’s longest portico up to San Luca. Lace up your sneakers and walk the 3.8-kilometer continuous covered portico—comprising exactly 666 arched brick vaults—from the city center all the way up to the hilltop Sanctuary of the Madonna di San Luca for sweeping views of the city and the rolling hills of Emilia-Romagna.',
    ],
    stayIn: 'Grand Hotel Majestic già Baglioni — The only five-star luxury hotel in the historic center of Bologna, set inside an 18th-century palazzo designed by architect Alfonso Torreggiani. Featuring antique Carrara marble, original frescoes by the Carracci school, polished Murano glass chandeliers, and an ancient Roman road preserved beneath its foundations, it is the city’s grandest heritage address.',
    scamShield: `The "Spaghetti Bolognese" Tourist Trap: Any restaurant in Bologna that advertises "Spaghetti Bolognese" on a chalkboard outside is an immediate, indisputable tourist trap catering to uninformed travelers. True ragù is always served with wide, flat egg tagliatelle (which allows the meat sauce to cling to the pasta), never thin dried spaghetti.

Overcharging for "Balsamic Vinegar" Souvenirs: Street markets often sell bottles labeled "Balsamic Vinegar of Modena" for €30–€50 that are merely cheap industrial wine vinegar colored with caramel syrup. Look for the wax-sealed, bulb-shaped bottles labeled Aceto Balsamico Tradizionale di Modena DOP, aged for a minimum of 12 or 25 years.

The University Arcade Bike Pickpockets: In the buzzing student neighborhoods around Via Zamboni and Piazza Verdi late on weekend nights, pickpockets on bicycles weave through dense crowds under the porticoes, grabbing phones from unwary hands. Keep your valuables zipped up.`,
    hotels: [{ name: 'Grand Hotel Majestic già Baglioni', neighbourhood: 'Historic centre', description: 'Bologna’s grand heritage hotel in an 18th-century palazzo, with Carracci-school frescoes and a preserved Roman road beneath it.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Food, historic arcades and university life', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'The Marconi Express links Bologna Airport (BLQ) with Bologna Centrale; check the current service and ticket details.' },
  },
  {
    name: 'Lake Como',
    slug: 'lake-como',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Lombardy',
    airport: 'MXP / LIN',
    image: '/lake-como-bellagio.jpg',
    imageData: {
      src: '/lake-como-bellagio.jpg',
      alt: 'Bellagio and the fork of Lake Como seen from a passenger ferry on the lake.',
      caption: 'Bellagio at the fork of Lake Como, viewed from the ferry.',
      credit: 'Daniel Case via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Bellagio_panorama_from_Lake_Como_ferry.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    weather: 'Alpine lake · mild summers',
    weatherDetails: { temp: 15, condition: 'Mild lake climate', wind: 'Lake breezes', sunlight: 'Bright summer days' },
    highlights: 'Bellagio · Varenna · Villa gardens',
    description: 'Dramatic Alpine peaks plunging straight into mirror-like water, grand neo-classical villas wrapped in cypress trees, polished mahogany Riva boats, and tranquil terrace breezes.',
    whyVisit: `Carved deep into the foothills of the Italian Alps by prehistoric glaciers, Lake Como (Lago di Como) is the undisputed jewel of Northern Italy’s lake district. Shaped like an inverted "Y", this deep body of water has been the favored sanctuary of Roman emperors, European nobility, and global cinema icons for centuries. What makes Lake Como so mesmerizing is its dramatic verticality: forested alpine peaks rise sharply from the shoreline, while down at the water’s edge, a gentle, sheltered microclimate allows sub-tropical gardens, giant palms, azaleas, and climbing wisteria to flourish around opulent Belle Époque palaces.

The heart of the lake is the Mid-Lake Triangle, where the lake’s three branches intersect. Here, pastel-painted villages sit across the water from one another, connected by a network of public passenger ferries. Bellagio, known as the "Pearl of the Lake," crowns the central promontory with cobbled stairways (salite) lined with silk boutiques, wine bars, and the manicured gardens of Villa Melzi. Across the water on the eastern shore lies Varenna, an ancient, romantic fishing village where colorful houses climb steeply from a lakeside promenade (Passeggiata degli Innamorati) beneath the medieval stone ruins of Castello di Vezio. To the west lies Tremezzina and Menaggio, home to some of the lake’s most legendary estates, including Villa Carlotta with its botanical gardens and Villa del Balbianello, famed for its sculpted holm oak trees and Hollywood film legacy.

To truly understand Lake Como, you must experience it from both its tranquil waters and its soaring panoramic heights. Renting a classic wooden runabout or taking the public ferry allows you to admire the grand villa facades that are completely invisible from the narrow coastal roads. Up on the cliffs, away from the lakeside bustle, old mule paths connect sleepy stone hamlets where church bells chime across the valley. Dining along the lake showcases fresh freshwater catches: delicate risotto con filetti di pesce persico (perch risotto sautéed in browned butter and sage), cured lake whitefish (missoltini), and hearty polenta, accompanied by crisp white wines from the nearby Franciacorta region.`,
    thingsToDo: [
      'The panoramic hike to Santuario della Madonna di San Martino. Start in the quiet village of Griante (just above Cadenabbia). Follow the ancient cobbled path past fourteen small shrines on a 45-minute climb up the limestone cliff of Monte San Martino. Standing outside the tiny 16th-century chapel perched directly over the cliff edge rewards you with the single finest panoramic view in Northern Italy—looking directly across the lake\'s fork at Bellagio, Varenna, and the Grigne mountains.',
      'Charter a wooden Riva speedboat to Villa del Balbianello. Take to the water with a private wooden motorboat. Approach the dramatic wooded promontory of Lenno from the lake, viewing the terraced gardens and loggia of Villa del Balbianello rising straight from the water.',
      'Sunset stroll along Varenna’s "Lovers\' Walk." As the afternoon tour boats depart, walk the red-railed pedestrian pathway suspended over the water connecting Varenna’s ferry dock with its picturesque pebble-stone harbor. Sit at a lakeside cafe with a spritz as the alpine shadows stretch across the lake.',
    ],
    stayIn: 'Grand Hotel Tremezzo — A vibrant, family-owned art nouveau palace sitting proudly on the western shore of Lake Como. Boasting three swimming pools—including an iconic heated pool floating directly inside the lake itself—luxurious period interiors decorated in brilliant jewel tones, private beach access, and an ultra-exclusive parkland setting, it is the epitome of classic Italian lakeside glamour.',
    scamShield: `The "Mid-Day Ferry Line" Nightmare: During summer months, ticket lines at the Bellagio and Varenna ferry docks can easily stretch to over an hour in direct sun, and foot passengers frequently miss full ferries. Buy a mid-lake day pass (Biglietto Giornaliero Centro Lago) online via the Navigazione Laghi portal or early in the morning to bypass the ticketing queues entirely.

Unregulated Private Water Taxi Pricing: Hailing private motorboats directly at public docks without an advance booking often leads to astronomical, arbitrary quotes (€200+ for a 10-minute crossing). Use the reliable public passenger ferries or book verified private charters through your hotel concierge with a fixed price agreed upon in advance.

Overpriced "Lakeside View" Restaurant Supplements: Certain waterside terraces in Bellagio add an automatic €5–€10 per person "vista lago" (lake view) surcharge on top of standard cover charges (coperto). Check the bottom of the printed menu for small-print table location fees before sitting down.`,
    hotels: [{ name: 'Grand Hotel Tremezzo', neighbourhood: 'Tremezzina · western shore', description: 'A family-owned Art Nouveau palace with lakeside gardens, period interiors and three swimming pools.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Ferry-hopping, villa gardens and Alpine scenery', idealStay: '3–4 days', bestMonths: 'May–June, September', airportToCentre: 'Milan Malpensa (MXP) and Linate (LIN) serve the area; continue by train, road and seasonal lake ferry.' },
  },
  {
    name: 'Turin',
    slug: 'turin',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Piedmont',
    airport: 'TRN',
    image: '/turin-mole-antonelliana.jpg',
    imageData: {
      src: '/turin-mole-antonelliana.jpg',
      alt: 'The Mole Antonelliana illuminated at dusk with the Alps in the background.',
      caption: 'The Mole Antonelliana, Turin’s architectural symbol, at dusk.',
      credit: 'Abbrey82 via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Mole_Antonelliana_di_sera.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    weather: 'Continental · Alpine influence',
    weatherDetails: { temp: 14, condition: 'Four distinct seasons', wind: 'Alpine breezes', sunlight: 'Bright summer days' },
    highlights: 'Mole Antonelliana · Egyptian Museum · Historic cafés',
    description: 'Regal Savoy royal boulevards, grand historic cafes serving bittersweet chocolate and espresso, aristocratic baroque palaces, and crisp Alpine breezes blowing down from the snow-covered peaks.',
    whyVisit: `Turin is Northern Italy’s most aristocratic, criminally underrated cultural jewel. As the former capital of the Duchy of Savoy and the first unified capital of Italy in 1861, Torino carries a majestic, imperial elegance that feels far more Parisian than Mediterranean. Laid out in a rational Roman grid of wide, tree-lined boulevards, monumental public squares (piazze), and over 18 kilometers of grand uniform stone arcades, Turin was built to display royal wealth and intellectual refinement. Yet beneath this aristocratic surface lies a fascinating dual identity: this is also the industrial birthplace of Fiat automobiles, a global capital of chocolate and vermouth, and a city long rumored in European lore to sit at the intersection of white and black magic triangles.

The city’s monumental core is Piazza Castello, framed by the imposing facades of Palazzo Madama and the Royal Palace of Turin (Palazzo Reale), home to the Savoy dynastic art collections and royal armory. Nearby stands the architectural symbol of the city, the Mole Antonelliana—a soaring, eccentric 167-meter masonry tower that now houses the world-class National Cinema Museum, offering an elevator ride through its cavernous dome. For art lovers, Turin's Museo Egizio holds the most extensive and significant collection of Egyptian antiquities outside of Cairo. Yet walking through the historic Quadrilatero Romano—the ancient Roman quarter—reveals a labyrinth of narrow cobbled alleys packed with independent artisan studios, contemporary art galleries, and vibrant modern installations like the famous Palazzo con il Piercing (Baci Urbani) at Via Palazzo di Città, where a modern steel ring pierces the 4th-floor corner of an 18th-century Baroque building.

Turin’s culinary heritage is decadent, refined, and deeply influenced by neighboring France. This is the birthplace of Italian cafe culture, where writers, philosophers, and royalty debated politics inside gilded 18th-century coffeehouses wrapped in dark walnut wood and velvet upholstery. The city is obsessed with chocolate, having invented Gianduiotto (a smooth blend of cocoa and roasted Langhe hazelnuts). Dining revolves around the rich specialties of Piedmont: handmade Agnolotti del Plin (tiny pinched meat ravioli tossed in roast-beef pan drippings), wafer-thin raw veal tartare (Carne Cruda all'Albese), and decadent dishes shaved with fragrant white truffles from nearby Alba, washed down with legendary local Barolo and Barbaresco red wines.`,
    thingsToDo: [
      'Drink a historic "Bicerin" at Caffè Al Bicerin. Visit this intimate historic coffeehouse on Piazza della Consolata, serving patrons since 1763. Order the original Bicerin—a sacred, layered concoction of piping-hot espresso, melted bittersweet chocolate, and cold, fresh whipped cream served in a clear glass. Do not stir it; drink it through the layers as intended.',
      'Hunt for modern art quirks in the historic center. Walk through the Quadrilatero Romano to the corner of Via Palazzo di Città and Piazzetta Corpus Domini. Look up to the fourth floor to spot the Palazzo con il Piercing—a massive steel hoop piercing through the corner of a classical 18th-century building, complete with painted drops of blue and red blood symbolizing Turin’s dual royal and working-class souls.',
      'The classic Vermouth aperitivo in Piazza Vittorio Veneto. Visit the sprawling, arcaded square of Piazza Vittorio Veneto at dusk. Order an authentic red Vermouth di Torino (invented here by Antonio Benedetto Carpano in 1786) over ice with an orange twist, looking out across the Po River to the illuminated church of Gran Madre di Dio.',
    ],
    stayIn: 'Principi di Piemonte | UNA Esperienze — Housed in a grand 1930s Rationalist landmark tower right in the historic center. Featuring polished parquet floors, Carrara marble bathrooms, an opulent mosaic-lined subterranean wellness spa, and an extraordinary panoramic cocktail lounge, it combines historic Piedmontese grandeur with sleek modern luxury.',
    scamShield: `Porta Nuova Station Luggage "Helpers": Outside the main train terminal of Torino Porta Nuova, persistent men offer to carry your bags or guide you toward taxi ranks and metro gates. Once they take hold of your luggage, they demand €10–€20 for a two-minute walk. Keep a firm grip on your bags and politely decline.

Fake "Alba White Truffle" Oil Scams: Souvenir shops around high-traffic tourist avenues sell small glass bottles labeled "Olio al Tartufo Bianco di Alba" for €15–€25. Virtually all commercial truffle oil is made using synthetic petroleum-derived chemical aroma (2,4-dithiapentane) with zero actual truffles. Buy verified vacuum-sealed truffles or jarred pastes from certified regional delicatessens (gastronomie).

Late-Night Valuables in San Salvario: The trendy neighborhood of San Salvario is fantastic for nightlife and craft beer, but the streets closest to the railway tracks can attract opportunistic pickpockets late on weekend nights. Keep your phone and wallet in secure front pockets.`,
    hotels: [{ name: 'Principi di Piemonte | UNA Esperienze', neighbourhood: 'Historic centre', description: 'A landmark 1930s tower hotel with Piedmontese grandeur, a mosaic-lined wellness spa and a panoramic cocktail lounge.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Museums, royal architecture, chocolate and aperitivo', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'Torino Airport (TRN) connects to the city by bus and rail; check current routes and schedules.' },
  },
  {
    name: 'Sorrento',
    slug: 'sorrento',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Campania',
    airport: 'NAP',
    image: '/sorrento-marina-grande.jpg',
    imageData: {
      src: '/sorrento-marina-grande.jpg',
      alt: 'Marina Grande in Sorrento, with the Gulf of Naples and Mount Vesuvius beyond.',
      caption: 'Marina Grande and the Gulf of Naples, viewed from above Sorrento.',
      credit: 'Falk2 via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:I08_329_Sorrento,_Bagni_S._Anna.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
    weather: 'Coastal Mediterranean climate',
    weatherDetails: { temp: 18, condition: 'Mild coastal climate', wind: 'Sea breezes', sunlight: 'Long summer days' },
    highlights: 'Piazza Tasso · Marina Grande · Lemon groves',
    description: 'Cliff-perched citrus gardens overlooking the sapphire Bay of Naples, the distant silhouette of Mount Vesuvius, grand Belle Époque terraces, and icy flutes of sweet limoncello.',
    whyVisit: `Perched majestically upon sheer tufa cliffs that drop vertically into the clear waters of the Gulf of Naples, Sorrento is the civilized, sun-drenched gateway to both the Amalfi Coast and the island of Capri. While strictly speaking part of the Sorrentine Peninsula rather than the Amalfi Coast proper, Sorrento offers the perfect blend of coastal relaxation, world-class hospitality, and strategic logistics. Unlike the steep, car-free staircases of Positano, Sorrento is flat, walkable, and easy to navigate, built atop a natural clifftop terrace that catches cool sea breezes all through the Mediterranean summer.

The town centers around Piazza Tasso, a bustling, sunlit square flanked by historic cafes, horse-drawn carriages, and the dramatic chasm of the Vallone dei Mulini (Valley of the Mills), an ancient green gorge overgrown with wild ferns where the ruins of a 10th-century flour mill sit frozen in time. From the main piazza, narrow, lively pedestrian lanes wind into the historic center, filled with family workshops practicing intarsio (traditional wooden marquetry), artisan leather sandal makers, and grocers piled high with the famous Limone di Sorrento IGP—massive, thick-skinned lemons prized for their aromatic essential oils. Wander through the quiet cloisters of the 14th-century Church of San Francesco, and you emerge onto the lush gardens of the Villa Comunale, where the panoramic cliff edge provides one of the most breathtaking views in Italy: a sweeping vista across the blue waters directly toward Mount Vesuvius.

Down below the limestone cliffs, accessible by scenic elevators or walking paths cut into the rock, lies Marina Grande. This ancient, sheltered fishing village retains its authentic, sleepy maritime soul, where colorful wooden dories rest on the pebble beach, fishermen mend their nets along the sea wall, and family-owned trattorias serve fresh catch on rustic wooden decks suspended over the water. Dining in Sorrento combines coastal seafood with the rich agricultural bounty of the peninsula: handmade Gnocchi alla Sorrentina baked in clay pots with sweet tomato sauce and molten fresh mozzarella, spaghetti tossed with zucchini and provolone del Monaco (Spaghetti alla Nerano), followed by frosted glasses of homemade limoncello poured straight from the freezer.`,
    thingsToDo: [
      'Sunset spritz on the cliff edge at Villa Comunale. Head to the manicured public park of Villa Comunale an hour before twilight. Grab an outdoor table at the cliffside kiosk, order an Aperol Spritz, and watch the sun dip below the Mediterranean horizon while Mount Vesuvius turns from charcoal grey to a soft, dusky purple across the bay.',
      'Seafood dinner down in Marina Grande. Walk down the ancient Greek stone ramp to the secluded fishing hamlet of Marina Grande. Dine on the wooden pier at Trattoria Da Emilia, sharing a platter of fried calamari, grilled sea bream, and house white wine with peach slices as the fishing boats rock gently against the docks.',
      'Walk among the fragrant lemon groves at I Giardini di Cataldo. Escape the midday sun into this historic, family-run lemon orchard tucked right in the center of town. Walk beneath the shade of traditional wooden pergolas (pagliarelle), sample authentic limoncello made from ancestral family recipes, and taste fresh lemon gelato churned on-site.',
    ],
    stayIn: 'Grand Hotel Excelsior Vittoria — Perched dramatically on the cliff edge in the center of Sorrento since 1834, this legendary five-star luxury landmark is entered through a private Mediterranean park of olive and citrus trees. Featuring Belle Époque frescoes, antique furnishings, private elevators down to the harbor docks, and Michelin-starred dining on the terrace, it has hosted Richard Wagner, Oscar Wilde, and Sophia Loren.',
    scamShield: `The Circumvesuviana Train Pickpocket Rings: The regional commuter train connecting Naples, Pompeii, and Sorrento is notorious for professional pickpocket teams. They create deliberate bottlenecks when boarding at Napoli Centrale, bumping into tourists carrying luggage to lift wallets and phones in seconds. Keep your valuables inside a secure neck pouch or money belt, or take the modern, air-conditioned Campania Express tourist train instead.

Mass-Produced "Inlaid Wood" Souvenirs: Sorrento is world-famous for handcrafted wood marquetry (intarsio). However, many souvenir shops on main shopping lanes sell mass-produced wooden boxes with laser-printed decals imported from overseas. Look for certified artisan ateliers where you can see the craftsperson actively cutting veneers by hand with a fretsaw.

The "Limoncello Factory" Free Tasting Pressure: Street shops offering "free shots" of limoncello often use aggressive sales tactics once you step inside, pushing marked-up bottles that contain artificial flavorings and corn syrup. Real artisan limoncello should contain only four ingredients: alcohol, water, sugar, and Sorrento lemon peels.`,
    hotels: [{ name: 'Grand Hotel Excelsior Vittoria', neighbourhood: 'Piazza Tasso · clifftop', description: 'A landmark Sorrento hotel in a private citrus-and-olive garden, with Belle Époque interiors and views over the bay.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Coastal stays, lemon groves and day trips', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'Naples International Airport (NAP) is the nearest major airport; continue by rail, bus or seasonal ferry.' },
  },
  {
    name: 'Positano',
    slug: 'positano',
    country: 'Italy',
    countrySlug: 'italy',
    region: 'Amalfi Coast',
    airport: 'NAP / QSR',
    image: '/positano-amalfi-coast.jpg',
    imageData: {
      src: '/positano-amalfi-coast.jpg',
      alt: 'Positano’s pastel houses rise above the beach and Tyrrhenian Sea.',
      caption: 'The hillside houses and beach of Positano on the Amalfi Coast.',
      credit: 'Bernard Gagnon via Wikimedia Commons',
      creditUrl: 'https://commons.wikimedia.org/wiki/File:Positano_(Italy)_02.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    weather: 'Coastal Mediterranean climate',
    weatherDetails: { temp: 18, condition: 'Mild coastal climate', wind: 'Sea breezes', sunlight: 'Long summer days' },
    highlights: 'Spiaggia Grande · Fornillo · Cliffside lanes',
    description: 'Sheer vertical pastel glamour, bright bougainvillea spilling over whitewashed stone, crisp white linen shirts, and glamorous sunset bellinis clinking on cliffside terraces.',
    whyVisit: `Positano is the glittering crown jewel of the Amalfi Coast—an intoxicating, vertical stage-set that looks as if it were chiseled directly out of a dream. Built into a steep rock amphitheater plunging down into the Tyrrhenian Sea, Positano’s iconic pastel houses—painted in shades of peach, rose, ochre, and blinding white—are stacked so tightly on top of one another that the roof of one villa serves as the terrace of the next. John Steinbeck famously captured its surreal verticality in Harper’s Bazaar in 1953: "Positano bites deep. It is a dream place that isn’t quite real when you are there and becomes beckoningly real after you have gone."

Living in Positano is an exercise in vertical stair-climbing. There is only one main road that winds in a single one-way loop through the upper town; everything else is navigated via the scalinatelle—a steep, labyrinthine network of ancient stone staircases, bougainvillea-shaded footpaths, and hidden alleyways. As you descend toward the water, the staircases are lined with upscale art galleries, bespoke tailors creating made-to-measure "Moda Positano" linen clothing, and cobblers crafting custom handmade leather sandals to your exact foot measurements while you wait. Dominating the lower town near the beach is the vibrant, yellow-and-green majolica-tiled dome of the Church of Santa Maria Assunta, home to a revered 12th-century Byzantine Black Madonna icon.

At the foot of the village lies the Spiaggia Grande, the bustling main beach lined with iconic orange-and-blue umbrellas, chic beach clubs, and water taxis waiting to whisk glamorous visitors away to secluded coves. Yet for those who seek quiet beauty, a short coastal walk along the cliffside path leads to Fornillo Beach, a peaceful pebble bay framed by medieval watchtowers. Dining in Positano is pure coastal romance: candlelit tables set on cliffside terraces perched hundreds of feet above the dark sea, platters of raw red Mediterranean prawns (gamberi rossi), delicate handmade pasta tossed with sea urchin, and chilled bottles of Campania white wines enjoyed as the lights of the vertical village illuminate the cliffs like a field of fallen stars.`,
    thingsToDo: [
      'Sunset Bellinis at Franco’s Bar. Arrive 30 minutes before opening at this ultra-stylish open-air cliffside cocktail bar (part of the Le Sirenuse family). Sip a perfectly chilled champagne cocktail beneath a vibrant modern yellow fountain, looking straight out over the pastel pyramid of Positano as the golden hour turns to twilight.',
      'Have custom leather sandals made to measure. Skip the mass-produced shoe shops. Walk into a heritage workshop like Safari or Artigianato Positano. Choose your leather straps, metallic buckles, and sole width; watch the craftsman nail, cut, and polish your custom sandals right before your eyes in twenty minutes.',
      'Escape the crowds at Fornillo Beach. Take the scenic, cliff-hugging stone walkway (Via Positanesi d’America) from the main pier around the headland to Fornillo Beach. Rent a wooden sunbed at a relaxed beach club (like Da Ferdinando), swim in the crystal-clear waters away from the mega-yachts, and enjoy a cold glass of white wine with fresh clam pasta.',
    ],
    stayIn: 'Le Sirenuse — The definitive benchmark of high-glamour Italian coastal luxury. Once the private summer residence of the noble Sersale family, this blood-red 18th-century palazzo features museum-quality antiques, an iconic lemon-tree-draped pool terrace, a private wooden vintage yacht, and unobstructed, cinematic views looking straight across the vertical pastel amphitheater of Positano.',
    scamShield: `The Spiaggia Grande Lounge Bed Shock: The prime front-row beach loungers on Positano’s main beach can cost anywhere from €80 to €150 per chair per day during July and August. Always confirm the exact price of the specific row you are sitting in before lying down, or head to the free public beach area (spiaggia libera) or over to Fornillo Beach for far more reasonable rates.

The Luggage Porter Surprise: Due to Positano’s vertical stairs, taking heavy luggage down to your hotel is impossible on your own. Professional luggage porters waiting at the top road or ferry pier offer transport services. However, prices are charged per bag (typically €15–€20 per suitcase). Confirm the total cost before handing your bags over, or you may face a €100 bill for a family’s luggage.

The "Reserved Taxi" Cancellation Scam: During peak season, local private taxi drivers sometimes accept airport transfer bookings from tourists, only to cancel at the last minute if a higher-paying VIP client offers a cash premium for a coastal ride. Always book transfers through reputable regional transfer agencies or your hotel’s front desk with written confirmation.`,
    hotels: [{ name: 'Le Sirenuse', neighbourhood: 'Central Positano · above Spiaggia Grande', description: 'A celebrated 18th-century palazzo with antique interiors, a lemon-tree terrace and cinematic views across Positano.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Coastal scenery, beach clubs and boutique shopping', idealStay: '2–3 days', bestMonths: 'May–June, September–early October', airportToCentre: 'Naples (NAP) is the main air gateway; Salerno (QSR) may suit some routes. Continue by road or seasonal ferry.' },
  },
  {
    name: 'Istanbul', slug: 'istanbul', country: 'Turkey', countrySlug: 'turkey', region: 'Marmara', airport: 'IST / SAW',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bosphorus_skyline_1.jpg/1280px-Bosphorus_skyline_1.jpg',
    imageData: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bosphorus_skyline_1.jpg/1280px-Bosphorus_skyline_1.jpg', alt: 'Historic Istanbul skyline across the Bosphorus', caption: 'The Bosphorus skyline, where Europe and Asia meet.', credit: 'Jwslubbock via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bosphorus_skyline_1.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    weather: 'Mild winters · warm summers', weatherDetails: { temp: 18, condition: 'Four-season city climate', wind: 'Bosphorus breezes', sunlight: 'Long summer days' }, highlights: 'Sultanahmet · Galata · Kadıköy',
    description: 'A layered city of imperial monuments, ferry crossings, lively food streets and neighborhoods spanning two continents.',
    whyVisit: `Istanbul is a city of overlapping worlds: Byzantine Constantinople, Ottoman capital and modern Turkish metropolis, all arranged around the Bosphorus. In Sultanahmet, Hagia Sophia and the Blue Mosque face one another across a historic square, while the Basilica Cistern reveals a quieter, subterranean side of the old city. The Topkapı Palace complex looks out over the water from the former imperial heart. These landmarks are extraordinary, but Istanbul is not a museum frozen in time; ferries, markets and neighbourhood streets keep daily life moving around them.\n\nCross the Galata Bridge among anglers and ferry commuters, then explore Karaköy’s old trading streets and the steep lanes climbing toward Galata Tower. Beyond the European shore, a public ferry carries you to Kadıköy, where produce markets, bookshops, cafés and meyhanes offer a lived-in counterpoint to the monumental sights. Üsküdar, on the Asian side, has its own waterfront mosques and sunset views back across the strait. The Bosphorus is not just scenery here: it is the city’s everyday crossroads, and a ferry ride is one of the simplest ways to feel its scale.\n\nEat as you wander: warm simit with tea, fish sandwiches near the water, lokum from a specialist shop, and a long meyhane meal of shared meze. Istanbul rewards a few unhurried days because its best moments are often between the headline sights: a ferry pulling away from the quay, the call to prayer echoing across rooftops, or a busy street settling into dinner.`,
    thingsToDo: ['Ride a public ferry from Karaköy to Kadıköy near sunset; buy tea and simit on board.', 'Visit the Basilica Cistern early and book timed entry through its official ticket channel.', 'Book a traditional hamam session in advance and check what the service includes.'],
    stayIn: 'Çırağan Palace Kempinski occupies a restored Ottoman palace on the Bosphorus; for a more connected city base, look around Karaköy or Sultanahmet.',
    scamShield: 'Agree on prices before accepting shoe-shine services or restaurant items not requested. Decline invitations from strangers to continue to a second venue, and use official transit ticket machines rather than unsolicited ticket helpers.',
    hotels: [{ name: 'Çırağan Palace Kempinski Istanbul', neighbourhood: 'Beşiktaş · Bosphorus', description: 'A restored Ottoman palace hotel on the European shore of the Bosphorus.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'History, food and cross-continental city life', idealStay: '3–5 days', bestMonths: 'April–May, September–October', airportToCentre: 'IST and SAW both connect to the city by public transport and taxi; check current routes and journey times.' },
  },
  {
    name: 'Cappadocia', slug: 'cappadocia', country: 'Turkey', countrySlug: 'turkey', region: 'Central Anatolia', airport: 'NAV / ASR',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Hot_air_balloons_over_valleys_near_G%C3%B6reme%2C_Cappadocia_at_dawn.JPG/1280px-Hot_air_balloons_over_valleys_near_G%C3%B6reme%2C_Cappadocia_at_dawn.JPG',
    imageData: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Hot_air_balloons_over_valleys_near_G%C3%B6reme%2C_Cappadocia_at_dawn.JPG/1280px-Hot_air_balloons_over_valleys_near_G%C3%B6reme%2C_Cappadocia_at_dawn.JPG', alt: 'Hot-air balloons drifting over the valleys near Göreme at dawn', caption: 'Hot-air balloons rise over the valleys near Göreme at dawn.', credit: 'MusikAnimal via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Hot_air_balloons_over_valleys_near_G%C3%B6reme,_Cappadocia_at_dawn.JPG', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    weather: 'Dry continental climate · cold winters', weatherDetails: { temp: 14, condition: 'Sunny days, cool nights', wind: 'Variable', sunlight: 'Bright high-altitude light' }, highlights: 'Göreme · Uçhisar · Rose Valley',
    description: 'A Central Anatolian landscape of volcanic fairy chimneys, cave churches, underground cities and balloon-filled dawn skies.',
    whyVisit: `Cappadocia is a landscape shaped by volcanoes, time and human ingenuity. Ash from ancient eruptions hardened into soft tuff, then wind and water carved it into sculptural pinnacles, ridges and honeycombed valleys. For centuries, people adapted this rock into homes, pigeon houses, chapels and entire underground settlements. The result is not one scenic viewpoint but a broad, inhabited region whose villages and valleys each reveal a different scale of that story.\n\nGöreme makes a practical base for the open-air museum, where rock-cut churches preserve vivid frescoes, and for walks through the surrounding valleys. Uçhisar’s natural citadel rises above the plain with expansive views; Ortahisar keeps a quieter village feel, while Mustafapaşa is known for historic stone houses and a different architectural character. Below ground, the vast complexes at Derinkuyu and Kaymaklı show how communities created refuge and shelter in the volcanic rock. Allow time to explore on foot, and remember that these are fragile heritage sites as well as dramatic scenery.\n\nThe dawn balloon flights are a striking way to see the terrain, but they depend on weather and aviation clearance, so a cancellation is part of the reality rather than a failure of the trip. From the ground, sunrise still brings changing light across the valleys. At dinner, look for testi kebabı, cooked in a sealed clay pot and opened at the table, alongside regional wines and other Anatolian dishes. Cappadocia is best when you balance the famous spectacle with quieter trails, village time and the stories held in the rock.`,
    thingsToDo: ['Walk a marked section of Rose or Red Valley and check trail conditions before setting out.', 'Visit Göreme Open-Air Museum and protect the fragile frescoes by following site rules.', 'If booking a balloon flight, choose an appropriately licensed operator; flights can be cancelled for weather and safety.'],
    stayIn: 'Museum Hotel in Uçhisar is a distinctive cave-suite stay; Göreme is convenient for first visits, tours and restaurants.',
    scamShield: 'Book balloon flights with established, licensed operators and confirm cancellation and refund terms in writing. Use a pre-arranged shuttle or agree the full transfer fare before departure. Do not buy or attempt to export purported antiquities.',
    hotels: [{ name: 'Museum Hotel', neighbourhood: 'Uçhisar', description: 'A restored cave-and-stone property with valley views and individually styled rooms.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Landscape, hiking and cultural heritage', idealStay: '3–4 days', bestMonths: 'April–June, September–October', airportToCentre: 'Nevşehir (NAV) is closer; Kayseri (ASR) has more connections. Arrange onward transfers in advance.' },
  },
  {
    name: 'Antalya', slug: 'antalya', country: 'Turkey', countrySlug: 'turkey', region: 'Turkish Riviera', airport: 'AYT',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Antalya_Kalei%C3%A7i_%C3%9C%C3%A7l%C3%BC_Kap%C4%B1_Hadrian_Kap%C4%B1s%C4%B1.jpg/1280px-Antalya_Kalei%C3%A7i_%C3%9C%C3%A7l%C3%BC_Kap%C4%B1_Hadrian_Kap%C4%B1s%C4%B1.jpg',
    imageData: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Antalya_Kalei%C3%A7i_%C3%9C%C3%A7l%C3%BC_Kap%C4%B1_Hadrian_Kap%C4%B1s%C4%B1.jpg/1280px-Antalya_Kalei%C3%A7i_%C3%9C%C3%A7l%C3%BC_Kap%C4%B1_Hadrian_Kap%C4%B1s%C4%B1.jpg', alt: 'Hadrian’s Gate, the Roman-era entrance to Antalya’s historic centre', caption: 'Hadrian’s Gate marks an entrance to Kaleiçi.', credit: 'Iamsinancelebi via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Antalya_Kalei%C3%A7i_%C3%9C%C3%A7l%C3%BC_Kap%C4%B1_Hadrian_Kap%C4%B1s%C4%B1.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    weather: 'Mediterranean · hot dry summers', weatherDetails: { temp: 22, condition: 'Mild winters, sunny summers', wind: 'Coastal breezes', sunlight: 'Abundant sunshine' }, highlights: 'Kaleiçi · Roman Harbor · Düden Falls',
    description: 'A Mediterranean city where Roman gates, Ottoman lanes, a working harbor and Taurus Mountain scenery meet.',
    whyVisit: `Antalya is both a modern Mediterranean city and a gateway to a remarkably layered coast. Its old quarter, Kaleiçi, spills downhill from Hadrian’s Gate through lanes of Ottoman-era houses, small courtyards and restored stone buildings to the old harbor. Pause at the marina to look back at the cliffs, then follow the waterfront or climb back into the quieter lanes. Beyond the historic core, the city opens into long promenades and beaches: Konyaaltı sits beneath the dramatic Taurus Mountains, while Lara stretches east along a broad sandy shore.\n\nThe surrounding region gives Antalya unusual depth for a beach destination. Perge’s colonnaded streets, Aspendos’ celebrated Roman theatre and the mountain setting of Termessos each offer a different encounter with antiquity. The Düden waterfalls provide a closer, easier nature break, with the lower falls dropping toward the sea. These places are spread out, so plan excursions as full outings rather than trying to squeeze them between swims. In summer, early starts make both archaeological sites and outdoor walks more comfortable.\n\nAntalya’s food draws on the coast and the fertile hinterland: grilled fish, seasonal citrus, herbs and piyaz, a local white-bean salad enriched with tahini. The city works well for travellers who want to combine an atmospheric old town with swimming, mountain scenery and serious historical sites—and who like having a lively city to return to after a day out.`,
    thingsToDo: ['Wander Kaleiçi in the late afternoon and descend to the old harbor.', 'Plan a day at Termessos only after checking access, weather and hiking conditions.', 'Visit the Düden Waterfalls and use official entry information for the relevant park.'],
    stayIn: 'RuinAdalia Hotel sits in Kaleiçi above archaeological remains; choose Konyaaltı for a beach-focused stay and easy promenade access.',
    scamShield: 'Check the printed menu and prices before ordering seafood or meze. Use the meter in licensed taxis or agree a fare clearly before travel; avoid paying unofficial ticket sellers.',
    hotels: [{ name: 'RuinAdalia Hotel', neighbourhood: 'Kaleiçi', description: 'A heritage-style boutique stay in the old town, with archaeological remains incorporated into the setting.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Old-town exploring, beaches and ancient sites', idealStay: '2–4 days', bestMonths: 'April–June, September–October', airportToCentre: 'Antalya Airport (AYT) connects to the centre by tram, bus and taxi; check current service.' },
  },
  {
    name: 'Bodrum', slug: 'bodrum', country: 'Turkey', countrySlug: 'turkey', region: 'Aegean Coast', airport: 'BJV',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Bodrum_Kalesi_ve_Mendirek_2015.jpg/1280px-Bodrum_Kalesi_ve_Mendirek_2015.jpg',
    imageData: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Bodrum_Kalesi_ve_Mendirek_2015.jpg/1280px-Bodrum_Kalesi_ve_Mendirek_2015.jpg', alt: 'Bodrum Castle and the harbor breakwater', caption: 'Bodrum Castle and the harbor at the Aegean edge.', credit: 'Hamdigumus via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bodrum_Kalesi_ve_Mendirek_2015.jpg', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' },
    weather: 'Aegean · hot, dry summers', weatherDetails: { temp: 23, condition: 'Sunny coastal climate', wind: 'Meltemi breezes', sunlight: 'Long summer days' }, highlights: 'Bodrum Castle · Gümüşlük · Yalıkavak',
    description: 'Aegean-white lanes, a historic harbor castle, quiet coves and the traditional wooden-boat culture of the Blue Cruise.',
    whyVisit: `Once a sleepy, whitewashed sponge-diving village known in antiquity as Halicarnassus, Bodrum has become one of the Aegean’s most magnetic coastal escapes. Set on a sun-drenched peninsula between the Turkish mainland and the Greek Dodecanese, it brings together Greek, Byzantine and Ottoman heritage with an international, late-summer glamour. Its low-rise white buildings, blue shutters and flowering bougainvillea give the town a distinct visual identity, while the surrounding coves and hills make it feel far removed from a conventional resort strip.\n\nBodrum Town gathers around the twin bays and the imposing Castle of Saint Peter, built by the Knights Hospitaller in the fifteenth century and now home to the Museum of Underwater Archaeology. Wander the pebble-paved lanes between the harbor, small shops and open-air bars, then explore further along the peninsula: Yalıkavak pairs a glamorous marina with restaurants and designer boutiques, while Gümüşlük is a more unhurried fishing village, known for its waterfront seafood tables and the submerged remains of ancient Myndos. Each pocket has its own pace, so a car or local transport opens up a more varied stay.\n\nBodrum is also closely tied to the Blue Cruise, the tradition of sailing the coves and islands of the Gulf of Gökova aboard a wooden gulet. On land, meals celebrate the Aegean: fresh fish, wild herbs, olive oil and kabak çiçeği dolması—delicate squash blossoms filled with seasoned rice. Come for the sea and evenings outdoors, but leave room for the peninsula’s layered history and the quieter villages beyond the marina.`,
    thingsToDo: ['Explore Bodrum Castle and check the museum’s current opening information.', 'Arrange a licensed small-group or private boat trip and confirm what is included.', 'Walk the Gümüşlük waterfront at dusk; ask for itemized prices before ordering seafood by weight.'],
    stayIn: 'The Bodrum EDITION is a high-end Yalıkavak option; central Bodrum suits visitors who want to walk to the castle and harbor.',
    scamShield: 'Ask beach clubs for the full written cover and minimum-spend terms before choosing a lounger. Confirm fish weight and total price before it is cooked, and use licensed boat operators with clear itineraries.',
    hotels: [{ name: 'The Bodrum EDITION', neighbourhood: 'Yalıkavak', description: 'A contemporary resort above Yalıkavak Bay with private beach access and dining options.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Aegean beaches, sailing and relaxed nights', idealStay: '3–5 days', bestMonths: 'May–June, September–October', airportToCentre: 'Milas–Bodrum Airport (BJV) is outside town; use a pre-booked transfer or scheduled service.' },
  },
  {
    name: 'Marmaris', slug: 'marmaris', country: 'Turkey', countrySlug: 'turkey', region: 'Muğla · Aegean–Mediterranean coast', airport: 'DLM',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Bozburun_Harbor_Yachts_Turkey.jpg',
    imageData: { src: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Bozburun_Harbor_Yachts_Turkey.jpg', alt: 'Yachts moored in Bozburun Bay in the Marmaris district', caption: 'Yachts in Bozburun Bay, on the Marmaris peninsula.', credit: 'Mr. M. Canbalaban via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:Bozburun_Harbor_Yachts_Turkey.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' },
    weather: 'Mediterranean · hot summers', weatherDetails: { temp: 22, condition: 'Sunny coastal climate', wind: 'Sea breezes', sunlight: 'Long summer days' }, highlights: 'Old Town · Marmaris Castle · Bozburun',
    description: 'A sheltered harbor beneath pine-covered mountains, with a historic castle and access to the quieter Bozburun peninsula.',
    whyVisit: `Marmaris curves around a sheltered bay where the Aegean and Mediterranean worlds meet, with pine-covered mountains dropping almost to the water. The central waterfront is lively and resort-oriented, but the lanes around Marmaris Castle offer a more intimate sense of the town’s history and harbor life. Follow the long seafront promenade toward İçmeler for an easy coastal walk, or take to the water to understand why the protected bays have made this stretch a favourite for sailing.\n\nBeyond the main resort, the wider peninsula rewards travellers willing to explore. The road toward Bozburun passes smaller settlements and quiet inlets; its working boatyards are part of a regional tradition of building wooden gulets. Nearby villages offer a calmer counterpoint to the marina and beach-club energy, with time for a swim, a harbor lunch or a slow drive through the hills. Boat trips make the coves accessible, but choose an operator with a clear route and realistic schedule.\n\nMarmaris is a good fit if you want comfortable beach infrastructure alongside opportunities to get away from it. The local table draws on seafood, olive oil, wild greens and pine honey from the surrounding forests. Stay close to the centre for easy access to restaurants and excursions, or choose a more secluded bay if the point of the trip is to trade nightlife for sea air and quiet mornings.`,
    thingsToDo: ['Visit Marmaris Castle and the old town early, before the warmest part of the day.', 'Choose a small, licensed boat excursion and confirm stops, duration and return time.', 'Explore Bozburun’s harbor villages and try local pine honey from a reputable producer.'],
    stayIn: 'D Maris Bay is a secluded luxury option on the peninsula; central Marmaris is practical for the marina, restaurants and transport.',
    scamShield: 'Check drink and service prices before ordering in nightlife areas. For water sports, use established operators, read the rental terms and photograph equipment condition before setting off.',
    hotels: [{ name: 'D Maris Bay', neighbourhood: 'Datça Peninsula · near Marmaris', description: 'A secluded coastal resort overlooking several coves on the peninsula.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Harbor life, boat trips and pine-fringed coves', idealStay: '3–5 days', bestMonths: 'May–June, September–October', airportToCentre: 'Dalaman Airport (DLM) is the usual air gateway; plan the road transfer ahead.' },
  },
  {
    name: 'Fethiye', slug: 'fethiye', country: 'Turkey', countrySlug: 'turkey', region: 'Turquoise Coast', airport: 'DLM',
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/%C3%96l%C3%BCdeniz_lagoon.jpg/1280px-%C3%96l%C3%BCdeniz_lagoon.jpg',
    imageData: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/%C3%96l%C3%BCdeniz_lagoon.jpg/1280px-%C3%96l%C3%BCdeniz_lagoon.jpg', alt: 'The turquoise lagoon and forested coastline of Ölüdeniz near Fethiye', caption: 'Ölüdeniz’s Blue Lagoon, a short journey from Fethiye.', credit: 'Hsuparneeuq via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:%C3%96l%C3%BCdeniz_lagoon.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
    weather: 'Mediterranean · hot summers', weatherDetails: { temp: 22, condition: 'Sunny coastal climate', wind: 'Mountain and sea breezes', sunlight: 'Long summer days' }, highlights: 'Ölüdeniz · Lycian Way · Kayaköy',
    description: 'A working harbor town and outdoor base for the Blue Lagoon, Lycian ruins, mountain trails and paragliding above the coast.',
    whyVisit: `Fethiye is a working harbor town with a dramatic backdrop: pine-clad slopes, the curve of the gulf and the high ridgeline of Babadağ. Known in antiquity as Telmessos, it still carries its past in the rock-cut Tomb of Amyntas, carved into the cliffs above the centre. The town itself is a useful, lived-in base rather than a resort in isolation, with a waterfront promenade, markets and ferries linking the mainland to nearby islands and coves. Sections of the Lycian Way begin or pass nearby, bringing hikers into a landscape where mountain paths and turquoise water are never far apart.\n\nA short journey away, Ölüdeniz is famous for its sheltered lagoon and the contrast between brilliant blue water and steep green slopes. Babadağ draws paragliders, while boat trips reach places such as Butterfly Valley when conditions and access allow. Inland, Kayaköy’s abandoned stone houses form a poignant historical landscape and a striking change of pace from the beach. These excursions are spread across the region, so Fethiye is best approached as a base for several days rather than a checklist of quick stops.\n\nThe central fish market is one of the town’s most distinctive dining experiences: choose seafood from the stalls and ask a nearby restaurant to prepare it, confirming the price and cooking charge first. Elsewhere, look for seasonal produce, grilled fish and Turkish meze. Fethiye suits travellers who want a mix of active days and easy evenings—walking, swimming or sailing by day, then returning to a harbour town with enough local life to feel grounded.`,
    thingsToDo: ['Visit Ölüdeniz and check beach access, local conditions and conservation rules.', 'Choose a licensed, insured paragliding company and verify pilot credentials and safety briefing.', 'Walk through Kayaköy respectfully and check current site access before visiting.'],
    stayIn: 'Hillside Beach Club occupies a private cove outside town; stay near Fethiye marina for walkable dining and ferry access.',
    scamShield: 'For paragliding, verify the operator’s credentials and insurance rather than choosing on price alone. Buy round-trip boat tickets to remote coves and confirm taxi fares or meters before departure.',
    hotels: [{ name: 'Hillside Beach Club', neighbourhood: 'Kalemya Bay', description: 'A resort in a pine-fringed cove outside central Fethiye, with beach and wellness facilities.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Outdoor activities, beaches and Lycian history', idealStay: '3–5 days', bestMonths: 'April–June, September–October', airportToCentre: 'Dalaman Airport (DLM) is the nearest major airport; continue by shuttle, bus or pre-booked transfer.' },
  },
  {
    name: 'Izmir', slug: 'izmir', country: 'Turkey', countrySlug: 'turkey', region: 'Aegean Coast', airport: 'ADB',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/View_of_the_waterfront_at_Izmir%2C_Turkey%2C_in_September_1964.jpg',
    imageData: { src: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/View_of_the_waterfront_at_Izmir%2C_Turkey%2C_in_September_1964.jpg', alt: 'Historic waterfront view of Izmir, photographed in 1964', caption: 'A historical view of Izmir’s waterfront, photographed in 1964.', credit: 'U.S. Navy via Wikimedia Commons', creditUrl: 'https://commons.wikimedia.org/wiki/File:View_of_the_waterfront_at_Izmir,_Turkey,_in_September_1964.jpg', license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Commons:Licensing' },
    weather: 'Aegean · hot, dry summers', weatherDetails: { temp: 21, condition: 'Mild winters, sunny summers', wind: 'Aegean breezes', sunlight: 'Bright summer days' }, highlights: 'Kordon · Kemeraltı · Konak',
    description: 'A relaxed Aegean metropolis of waterfront promenades, historic markets, Roman remains and easy rail links to ancient sites.',
    whyVisit: `Izmir, ancient Smyrna, is a large, open-feeling Aegean city whose pleasures are as much about daily rhythm as monuments. The Kordon waterfront stretches along the gulf, where residents walk, cycle and gather for the evening light. Nearby Konak Square is marked by the delicate clock tower, and the Agora of Smyrna preserves Roman arches and colonnades amid the modern city. In Alsancak, leafy streets, cafés and restaurants give the centre a relaxed, contemporary energy.\n\nKemeraltı is the city’s historic commercial heart: a lively maze of covered lanes, small workshops, courtyards and traditional shops, with Kızlarağası Hanı offering a pause in the bustle. It is a place to browse rather than rush, especially if you enjoy seeing how a market district works beyond its most photogenic corners. Izmir’s food has its own character too. Try boyoz, the flaky pastry often eaten at breakfast, kumru sandwiches, local seafood and seasonal greens, alongside the city’s strong coffee and bakery culture.\n\nThe city also makes a practical base for exploring the Aegean coast and antiquity. Ephesus is a substantial day trip and deserves time for its archaeological site rather than a hurried stop; the Çeşme peninsula offers a different contrast of beaches, small towns and coastal scenery. Return to Izmir for an evening walk beside the gulf and dinner in Alsancak. It is an especially good choice for travellers who want a real city experience with history and easy onward journeys, not just a beach resort.`,
    thingsToDo: ['Walk the Kordon near sunset and continue into Alsancak for dinner.', 'Explore Kemeraltı and Kızlarağası Hanı, keeping an eye on opening hours.', 'Plan a separate day for Ephesus; use official site ticket and transport information.'],
    stayIn: 'Key Hotel overlooks the waterfront near Konak; Alsancak is a convenient base for cafés, dining and the Kordon.',
    scamShield: 'Use official transit card machines or staffed sales points rather than unsolicited ticket assistance. Check the displayed menu and confirm any item priced by weight before ordering.',
    hotels: [{ name: 'Key Hotel', neighbourhood: 'Konak Waterfront', description: 'A contemporary boutique hotel in a restored waterfront building with gulf views.', priceBand: 'Check current rates', href: hotelLink }],
    quickFacts: { bestFor: 'Waterfront city life, markets and archaeological day trips', idealStay: '2–3 days', bestMonths: 'April–June, September–October', airportToCentre: 'Adnan Menderes Airport (ADB) connects to the centre by İZBAN rail, bus and taxi.' },
  },
  ...greeceDestinations,
  ...canaryDestinations,
  ...balearicDestinations,
]

export const countryFilters = ['Spain', 'Portugal', 'Italy', 'Turkey', 'France', 'Greece']
export const getDestination = (country: string, city: string) => destinations.find((item) => item.countrySlug === country.toLowerCase() && item.slug === city.toLowerCase())
