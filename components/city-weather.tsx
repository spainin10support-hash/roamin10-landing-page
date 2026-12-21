import { CloudSun, Wind } from 'lucide-react'
import { getDestinationCoordinates } from '@/lib/destination-coordinates'
import { describeWeather, getCurrentWeather } from '@/lib/weather'

type CityWeatherProps = {
  cityName: string
  countrySlug: string
  citySlug: string
}

export async function CityWeather({ cityName, countrySlug, citySlug }: CityWeatherProps) {
  const coordinates = getDestinationCoordinates(countrySlug, citySlug)
  const current = coordinates
    ? await getCurrentWeather(coordinates.latitude, coordinates.longitude)
    : null

  return (
    <section className="editorial-section city-live-weather" aria-labelledby="city-weather-title">
      <h2 id="city-weather-title">Current weather in {cityName}</h2>
      <div className="weather-row" aria-live="polite">
        {current ? (
          <>
            <strong>{Math.round(current.temperature)}°C</strong>
            <span><CloudSun size={17} aria-hidden="true" /> {describeWeather(current.symbolCode)}</span>
            <small><Wind size={15} aria-hidden="true" /> Wind {Math.round(current.windSpeed)} km/h</small>
          </>
        ) : (
          <>
            <strong aria-hidden="true">—</strong>
            <span><CloudSun size={17} aria-hidden="true" /> Weather unavailable right now</span>
            <small>Try again later</small>
          </>
        )}
      </div>
      <p className="weather-attribution">
        Current conditions · Refreshes about every three hours · Weather data by{' '}
        <a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a>
        {' '}under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      </p>
    </section>
  )
}
