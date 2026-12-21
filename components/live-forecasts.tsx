import { CloudSun } from 'lucide-react'
import { describeWeather, getCurrentWeather } from '@/lib/weather'

const locations = [
  { name: 'Granada', latitude: 37.1773, longitude: -3.5986 },
  { name: 'Seville', latitude: 37.3891, longitude: -5.9845 },
  { name: 'Barcelona', latitude: 41.3874, longitude: 2.1686 },
  { name: 'Algarve', latitude: 37.0194, longitude: -7.9304 },
  { name: 'Amalfi Coast', latitude: 40.6281, longitude: 14.4849 },
  { name: 'Santorini', latitude: 36.3932, longitude: 25.4615 },
  { name: 'Nice', latitude: 43.7102, longitude: 7.262 },
] as const

export async function LiveForecasts() {
  const forecasts = await Promise.all(
    locations.map(({ latitude, longitude }) => getCurrentWeather(latitude, longitude)),
  )

  return (
    <section id="forecasts" className="forecast-section">
      <div className="section-heading">
        <p className="eyebrow">Live Mediterranean weather</p>
        <h2>Know the mood before you go.</h2>
        <p>Current conditions · refreshes about every three hours</p>
      </div>
      <div className="forecast-row">
        {locations.map((location, index) => {
          const current = forecasts[index]
          const hasConditions = current !== null && current !== undefined

          return (
            <article className="forecast-card" key={location.name}>
              <div className="forecast-top">
                <strong>{location.name}</strong>
                <CloudSun size={19} aria-hidden="true" />
              </div>
              {hasConditions ? (
                <>
                  <div className="forecast-temp">{Math.round(current.temperature)}°C</div>
                  <p>{describeWeather(current.symbolCode)}</p>
                  <div className="forecast-stats"><span>Wind {Math.round(current.windSpeed)} km/h</span></div>
                </>
              ) : (
                <>
                  <div className="forecast-temp forecast-unavailable">—</div>
                  <p>Weather unavailable right now</p>
                  <div className="forecast-stats"><span>Try again later</span></div>
                </>
              )}
            </article>
          )
        })}
      </div>
      <p className="forecast-attribution">
        Weather data by <a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a>
        {' '}· Licensed under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      </p>
    </section>
  )
}
