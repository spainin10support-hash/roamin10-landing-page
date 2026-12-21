import { CloudSun, Luggage, Wind } from 'lucide-react'
import { getDestinationCoordinates } from '@/lib/destination-coordinates'
import { describeWeather, getCurrentWeather, getFiveDayForecast } from '@/lib/weather'

type CityWeatherProps = {
  cityName: string
  countrySlug: string
  citySlug: string
}

function getPackingTips(temperature: number, windSpeed: number, symbolCode?: string) {
  const baseCode = symbolCode?.replace(/_(day|night|polartwilight)$/, '') ?? ''
  const tips: string[] = []

  if (temperature < 10) tips.push('Pack a warm coat, plus a mid-layer for cooler mornings and evenings.')
  else if (temperature < 18) tips.push('Bring a light jacket or extra layer for the cooler parts of the day.')
  else if (temperature >= 27) tips.push('Choose breathable clothes and pack sun protection for time outdoors.')
  else tips.push('Light layers should be comfortable from daytime exploring into the evening.')

  if (/rain|sleet|snow|thunder|fog/.test(baseCode)) {
    tips.push('The forecast suggests wet or unsettled weather; take a compact umbrella or waterproof layer.')
  } else if (/clear|fair/.test(baseCode)) {
    tips.push('Clearer skies are forecast, so sunglasses and sunscreen are useful for long walks.')
  }

  if (windSpeed >= 25) tips.push('It may feel breezy: a wind-resistant outer layer will help.')
  tips.push('Comfortable walking shoes are a good choice for exploring the city.')

  return tips.slice(0, 3)
}

function formatForecastDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`))
}

export async function CityWeather({ cityName, countrySlug, citySlug }: CityWeatherProps) {
  const coordinates = getDestinationCoordinates(countrySlug, citySlug)
  const [current, forecast] = coordinates
    ? await Promise.all([
        getCurrentWeather(coordinates.latitude, coordinates.longitude),
        getFiveDayForecast(coordinates.latitude, coordinates.longitude),
      ])
    : [null, []]
  const packingTips = current
    ? getPackingTips(current.temperature, current.windSpeed, current.symbolCode)
    : []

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
      {packingTips.length > 0 && (
        <aside className="weather-packing" aria-labelledby="weather-packing-title">
          <h3 id="weather-packing-title"><Luggage size={17} aria-hidden="true" /> What to pack today</h3>
          <ul>{packingTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </aside>
      )}
      {forecast.length > 0 && (
        <section className="weather-forecast" aria-labelledby="weather-forecast-title">
          <div className="weather-forecast-heading">
            <h3 id="weather-forecast-title">5-day forecast</h3>
            <p>Daily high / low</p>
          </div>
          <ul className="weather-forecast-grid">
            {forecast.map((day) => (
              <li className="weather-forecast-day" key={day.date}>
                <time dateTime={day.date}>{formatForecastDate(day.date)}</time>
                <p><CloudSun size={16} aria-hidden="true" /> {describeWeather(day.symbolCode)}</p>
                <div className="weather-forecast-temperatures">
                  <strong>{day.high}°</strong>
                  <span>{day.low}°</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="weather-attribution">
        Current conditions · Refreshes about every three hours · Weather data by{' '}
        <a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a>
        {' '}under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      </p>
    </section>
  )
}
