'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const FLIGHT_MAP_SRC =
  'https://tpwdgt.com/content?currency=gbp&trs=606833&shmarker=712583&lat=51.5073509&lng=-0.1277583&powered_by=true&search_host=flights.roamin10.com%2Fflights&locale=en&origin=LON&value_min=0&value_max=1000000&round_trip=true&only_direct=false&radius=1&draggable=true&disable_zoom=false&show_logo=false&scrollwheel=false&primary=%23245a72&secondary=%23d96b43&light=%23ffffff&width=1100&height=380&zoom=2&promo_id=4054&campaign_id=100'

function getFlightMapSrc() {
  const url = new URL(FLIGHT_MAP_SRC)
  if (window.matchMedia('(max-width: 640px)').matches) {
    url.searchParams.set('zoom', '3')
  }
  return url.toString()
}
const FLIGHTS_URL = 'https://flights.roamin10.com/?origin_iata=LON&currency=gbp'

export function FlightPriceMap() {
  const widgetMountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = widgetMountRef.current
    if (!mount) return

    let observer: IntersectionObserver | undefined

    const loadWidget = () => {
      if (!mount.isConnected || mount.dataset.tpWidgetLoaded === 'true') return

      mount.dataset.tpWidgetLoaded = 'true'
      const script = document.createElement('script')
      script.async = true
      script.charset = 'utf-8'
      script.src = getFlightMapSrc()
      script.onerror = () => {
        mount.dataset.tpWidgetLoaded = 'false'
        const fallback = document.createElement('p')
        fallback.className = 'flight-map-unavailable'
        fallback.textContent = 'The fare map is unavailable right now. Use the flight search link above to continue.'
        mount.replaceChildren(fallback)
      }
      mount.appendChild(script)
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect()
            loadWidget()
          }
        },
        { rootMargin: '240px 0px' },
      )
      observer.observe(mount)
    } else {
      loadWidget()
    }

    return () => observer?.disconnect()
  }, [])

  return (
    <section className="flight-price-section" aria-labelledby="flight-price-title">
      <div className="flight-price-header">
        <div className="flight-price-copy">
          <p className="eyebrow">Flights from London · Return fares · GBP</p>
          <h2 id="flight-price-title">Find your next fare.</h2>
          <p>Explore return-flight prices from London. Select a map price to view available flight options.</p>
        </div>
        <a className="primary-btn flight-price-search-link" href={FLIGHTS_URL} rel="sponsored">
          Search flights from London <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div
        className="flight-price-map-frame"
        ref={widgetMountRef}
        role="region"
        aria-label="Interactive map of return-flight prices from London"
      />
      <p className="flight-price-disclosure">
        Fares and availability can change before booking. Bookings are completed with the airline or travel agent. Roamin10 may earn a commission from qualifying bookings at no extra cost to you.
      </p>
    </section>
  )
}
