import { CloudSun } from 'lucide-react'

const REFRESH_SECONDS = 10_800
const locations = [
  { name: 'Granada', latitude: 37.1773, longitude: -3.5986 },
  { name: 'Seville', latitude: 37.3891, longitude: -5.9845 },
  { name: 'Barcelona', latitude: 41.3874, longitude: 2.1686 },
  { name: 'Algarve', latitude: 37.0194, longitude: -7.9304 },
  { name: 'Amalfi Coast', latitude: 40.6281, longitude: 14.4849 },
  { name: 'Santorini', latitude: 36.3932, longitude: 25.4615 },
  { name: 'Nice', latitude: 43.7102, longitude: 7.262 },
] as const

type WeatherReading = {
  temperature?: number
  windSpeed?: number
  symbolCode?: string
} | null

type LocationForecastResponse = {
  properties?: {
    timeseries?: Array<{
      data?: {
        instant?: { details?: { air_temperature?: number; wind_speed?: number } }
        next_1_hours?: { summary?: { symbol_code?: string } }
        next_6_hours?: { summary?: { symbol_code?: string } }
        next_12_hours?: { summary?: { symbol_code?: string } }
      }
    }>
  }
}

const weatherDescriptions: Record<string, string> = {
  clearsky: 'Clear sky',
  fair: 'Fair',
  partlycloudy: 'Partly cloudy',
  cloudy: 'Cloudy',
  fog: 'Fog',
  lightrain: 'Light rain',
  rain: 'Rain',
  heavyrain: 'Heavy rain',
  lightrainshowers: 'Light rain showers',
  rainshowers: 'Rain showers',
  heavyrainshowers: 'Heavy rain showers',
  sleet: 'Sleet',
  snow: 'Snow',
  lightsnow: 'Light snow',
  heavysnow: 'Heavy snow',
  thunderstorm: 'Thunderstorm',
  lightrainandthunder: 'Light rain and thunder',
  rainandthunder: 'Rain and thunder',
  heavyrainandthunder: 'Heavy rain and thunder',
}

function describeWeather(symbolCode?: string) {
  if (!symbolCode) return 'Current conditions'
  const baseCode = symbolCode.replace(/_(day|night|polartwilight)$/, '')
  return weatherDescriptions[baseCode] ?? baseCode.replaceAll('_', ' ')
}

async function getCurrentWeather(latitude: number, longitude: number): Promise<WeatherReading> {
  const url = new URL('https://api.met.no/weatherapi/locationforecast/2.0/compact')
  url.searchParams.set('lat', latitude.toFixed(4))
  url.searchParams.set('lon', longitude.toFixed(4))

  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Roamin10/1.0 (+https://www.roamin10.com/)' },
      next: { revalidate: REFRESH_SECONDS },
    })
    if (!response.ok) return null

    const result = await response.json() as LocationForecastResponse
    const data = result.properties?.timeseries?.[0]?.data
    const details = data?.instant?.details
    if (!data || details?.air_temperature === undefined || details.wind_speed === undefined) return null

    return {
      temperature: details.air_temperature,
      windSpeed: details.wind_speed,
      symbolCode: data.next_1_hours?.summary?.symbol_code
        ?? data.next_6_hours?.summary?.symbol_code
        ?? data.next_12_hours?.summary?.symbol_code,
    }
  } catch {
    return null
  }
}

async function getAllCurrentWeather() {
  return Promise.all(locations.map(({ latitude, longitude }) => getCurrentWeather(latitude, longitude)))
}

export async function LiveForecasts() {
  const forecasts = await getAllCurrentWeather()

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
          const temperature = current?.temperature
          const windSpeed = current?.windSpeed
          const symbolCode = current?.symbolCode
          const hasConditions = temperature !== undefined && windSpeed !== undefined

          return (
            <article className="forecast-card" key={location.name}>
              <div className="forecast-top">
                <strong>{location.name}</strong>
                <CloudSun size={19} aria-hidden="true" />
              </div>
              {hasConditions ? (
                <>
                  <div className="forecast-temp">{Math.round(temperature)}°C</div>
                  <p>{describeWeather(symbolCode)}</p>
                  <div className="forecast-stats"><span>Wind {Math.round(windSpeed)} km/h</span></div>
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
        Weather data by <a href="https://www.met.no/en" target="_blank" rel="noreferrer">MET Norway</a> · Licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
      </p>
    </section>
  )
}
