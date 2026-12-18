import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Car, CloudSun, Plane, ShieldCheck, Smartphone } from 'lucide-react'
import { destinations, getDestination } from '@/lib/destinations'
import { AffiliateLink } from '@/components/affiliate-link'
import { CityEmailSignup } from '@/components/city-email-signup'
import { TurbopassAttractionsCard } from '@/components/turbopass-attractions-card'
import { BookingWidget } from '@/components/booking-widget'
import { SpainStayWidget } from '@/components/spain-stay-widget'
import { CAR_HIRE_URL, flightsUrl, HOTEL_OPEN_MODE, HOTELS_HOME_URL, hotelUrl } from '@/lib/affiliate'
import { SiteHeader } from '@/components/site-header'

export function generateStaticParams() {
  return destinations.map((destination) => ({ country: destination.countrySlug, city: destination.slug }))
}

function getMetaDescription(text: string) {
  const summary = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/)[0] ?? text.trim()
  if (summary.length <= 160) return summary
  const shortened = summary.slice(0, 157)
  return `${shortened.slice(0, shortened.lastIndexOf(' ')).trimEnd()}…`
}

export async function generateMetadata({ params }: { params: Promise<{ country: string; city: string }> }): Promise<Metadata> {
  const { country, city } = await params
  const destination = getDestination(country, city)
  if (!destination) notFound()

  const title = `${destination.name} Travel Guide: Where to Stay & What to Do | Roamin10`
  const description = getMetaDescription(destination.description)
  const url = `https://www.roamin10.com/${destination.countrySlug}/${destination.slug}`
  const imageUrl = new URL(destination.image, 'https://www.roamin10.com').toString()
  const imageAlt = destination.imageData?.alt ?? `${destination.name} travel guide in ${destination.country}`

  return {
    title,
    description,
    keywords: [destination.name, `${destination.name} travel guide`, `${destination.name} hotels`, `${destination.name} things to do`],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Roamin10',
      type: 'article',
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}

function EditorialParagraphs({ text }: { text: string }) {
  return <>{text.split(/\n\n+/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>
}

function BookingSections({ city, slug, airport }: { city: string; slug: string; airport: string }) {
  const items = [{ title: 'Flights', icon: Plane, text: `Flights to ${city}`, href: flightsUrl(slug, airport) }]
  if (CAR_HIRE_URL) items.push({ title: 'Car Hire', icon: Car, text: `Car hire in ${city}`, href: CAR_HIRE_URL })
  return <section id="booking" className="static-booking" aria-labelledby="booking-title"><p className="eyebrow">Know where you&apos;re going?</p><h2 id="booking-title">Book {city} without the noise.</h2><div className="quick-booking-row">{items.map(({ title, icon: Icon, text, href }) => <AffiliateLink className="quick-booking-pill" href={href} key={title}><Icon size={16} /><span><strong>{title}</strong><small>{text}</small></span><ArrowRight size={14} /></AffiliateLink>)}</div><p className="disclosure">Car hire links may earn me a little commission, at no extra cost to you.</p></section>
}

export default async function CityPage({ params }: { params: Promise<{ country: string; city: string }> }) {
  const { country, city } = await params
  const destination = getDestination(country, city)
  if (!destination) notFound()
  const related = destinations.filter((item) => item.slug !== destination.slug && (destination.region === 'Balearic Islands' ? item.region === destination.region : item.country === destination.country)).slice(0, 3)
  const jsonLd = { '@context': 'https://schema.org', '@type': 'TouristDestination', name: destination.name, description: destination.description, image: destination.image.startsWith('http') ? destination.image : `https://www.roamin10.com${destination.image}`, touristType: 'Leisure travelers', containedInPlace: { '@type': 'Country', name: destination.country } }
  const breadcrumbJsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.roamin10.com/' }, { '@type': 'ListItem', position: 2, name: destination.country, item: 'https://www.roamin10.com/#destinations' }, { '@type': 'ListItem', position: 3, name: destination.name, item: `https://www.roamin10.com/${destination.countrySlug}/${destination.slug}` }] }
  return <main className={`site-shell city-page${country === 'spain' ? ' city-page--spain' : ''}`}><SiteHeader cityPage flightHref="#booking" /><article className="city-editorial"><figure className={`city-editorial-image${destination.slug === 'alicante' ? ' city-editorial-image-alicante' : destination.slug === 'florence' ? ' city-editorial-image-florence' : ''}`}>{destination.imageData ? <Image src={destination.imageData.src} alt={destination.imageData.alt} width={1152} height={2048} quality={75} priority sizes="(max-width: 640px) calc(100vw - 30px), (max-width: 1100px) 35vw, 390px" /> : <img src={destination.image} alt={`${destination.name} travel guide`} width="1400" height="1050" loading="eager" fetchPriority="high" />}<figcaption>{destination.imageData?.caption ?? `${destination.name}, unfiltered.`}{destination.imageData?.credit && <span className="image-credit">Photo by <a href={destination.imageData.creditUrl} target="_blank" rel="noreferrer">{destination.imageData.credit}</a>{destination.imageData.license && <> · <a href={destination.imageData.licenseUrl} target="_blank" rel="noreferrer">{destination.imageData.license}</a></>}</span>}</figcaption></figure><div className="city-editorial-copy"><Link className="back-link" href="/#destinations">← All destinations</Link><p className="eyebrow">{destination.country} · {destination.region}</p><h1>{destination.name}, <em>unfiltered.</em></h1><p className="lead">{destination.description}</p>{destination.quickFacts && <section className="editorial-section quick-facts"><h2>Quick answer</h2><div className="quick-facts-grid"><p><strong>Best for</strong>{' '}{destination.quickFacts.bestFor}</p><p><strong>Ideal stay</strong>{' '}{destination.quickFacts.idealStay}</p><p><strong>Best months</strong>{' '}{destination.quickFacts.bestMonths}</p><p><strong>Airport to centre</strong>{' '}{destination.quickFacts.airportToCentre}</p></div></section>}<section className="editorial-section"><h2>Why Visit</h2><EditorialParagraphs text={destination.whyVisit} /></section><section className="editorial-section"><h2>Top 3 Things to Do</h2><ol className="things-list">{destination.thingsToDo.map((thing, index) => <li key={thing}><span>{index + 1}</span>{thing}</li>)}</ol></section>{country === 'spain' && <TurbopassAttractionsCard citySlug={city} countrySlug={country} />}<section className="editorial-section"><h2>Live Weather Right Now</h2><div className="weather-row"><strong>{destination.weatherDetails.temp}°</strong><span><CloudSun size={17} /> {destination.weatherDetails.condition}</span><small>Wind {destination.weatherDetails.wind} · {destination.weatherDetails.sunlight} sunlight</small></div></section><section className="editorial-section"><h2>Where to Stay / Insider Pick</h2><p>{destination.stayIn}</p>{destination.hotels.map((hotel) => <div className="hotel-pick" key={hotel.name}><div><h3>{hotel.name}</h3><small>{hotel.neighbourhood} · {hotel.priceBand}</small></div><p>{hotel.description}</p><AffiliateLink className="hotel-booking-link" href={HOTEL_OPEN_MODE === 'evergreen' ? HOTELS_HOME_URL : hotelUrl(hotel.name, destination.name)}><span>{HOTEL_OPEN_MODE === 'evergreen' ? 'Search on Booking.com' : 'Check availability on Booking.com'}</span><ArrowRight size={14} aria-hidden="true" /></AffiliateLink></div>)}{destination.neighbourhoods && <div className="neighbourhood-list"><h3>Neighbourhoods</h3>{destination.neighbourhoods.map((area) => <p key={area.name}><strong>{area.name}</strong>{area.description}</p>)}</div>}<p className="disclosure">If you book through my links I may earn a little commission, at no extra cost to you.</p></section>{destination.eatDrink && <section className="editorial-section"><h2>Eating and drinking</h2><p>{destination.eatDrink}</p></section>}{destination.gettingThereAround && <section className="editorial-section"><h2>Getting there and around</h2><p>{destination.gettingThereAround}</p></section>}{destination.whenToGo && <section className="editorial-section"><h2>When to go</h2><p>{destination.whenToGo}</p></section>}{destination.dayTrips && <section className="editorial-section"><h2>Day trips</h2><ul className="things-list">{destination.dayTrips.map((trip) => <li key={trip}><span>→</span>{trip}</li>)}</ul></section>}<section className="editorial-section scam-shield"><h2><ShieldCheck size={20} /> Scam Shield</h2><EditorialParagraphs text={destination.scamShield} /></section>{destination.faq && <section className="editorial-section faq-section"><h2>FAQ</h2>{destination.faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>}<CityEmailSignup /><div className="app-cta"><Smartphone size={20} /><span><strong>Take Roamin10 with you</strong><small>Save this guide in the Roamin10 app on Google Play.</small></span><a href="https://play.google.com/store/apps/details?id=com.roamin10.twa&pcampaignid=web_share" target="_blank" rel="noopener">Get the app <ArrowRight size={14} /></a></div>{destination.slug === 'benidorm' && <section className="king-benidorm city-king-benidorm" aria-labelledby="city-king-benidorm-title"><div><p className="eyebrow">Spain ambassador</p><span className="tv-badge">As seen on TV</span><h2 id="city-king-benidorm-title">The King of Benidorm</h2><p>Thinking about a trip to Benidorm? Tune in to the King of Benidorm for insider tips, local knowledge and everything you need before you go.</p></div><div className="king-benidorm-links"><a href="https://www.tiktok.com/@benidorm_og_tiktok_live" target="_blank" rel="noopener noreferrer">TikTok <ArrowRight size={15} /></a><a href="https://youtube.com/@benidorm_youtube_guide" target="_blank" rel="noopener noreferrer">YouTube <ArrowRight size={15} /></a></div></section>}</div></article><BookingSections city={destination.name} slug={destination.slug} airport={destination.airport} />{country === 'spain' ? <SpainStayWidget key={`${country}/${city}`} city={destination.name} /> : <BookingWidget key={`${country}/${city}`} city={destination.name} />}<section className="related-destinations"><p className="eyebrow">Keep roaming</p><h2>More from {destination.country}</h2><div className="related-grid">{related.map((item) => <Link key={item.slug} href={`/${item.countrySlug}/${item.slug}`}><img src={item.imageData?.src ?? item.image} alt={item.imageData?.alt ?? `${item.name} travel guide`} /><span>{item.name}<ArrowRight size={14} /></span></Link>)}</div></section><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} /></main>
}
