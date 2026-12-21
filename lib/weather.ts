export const WEATHER_REFRESH_SECONDS = 10_800

export type WeatherReading = {
  temperature: number
  windSpeed: number
  symbolCode?: string
} | null

type LocationForecastEntry = {
  time?: string
  data?: {
    instant?: { details?: { air_temperature?: number; wind_speed?: number } }
    next_1_hours?: { summary?: { symbol_code?: string } }
    next_6_hours?: { summary?: { symbol_code?: string } }
    next_12_hours?: { summary?: { symbol_code?: string } }
  }
}

type LocationForecastResponse = {
  properties?: { timeseries?: LocationForecastEntry[] }
}

export type DailyWeatherForecast = {
  date: string
  high: number
  low: number
  symbolCode?: string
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

export function describeWeather(symbolCode?: string) {
  if (!symbolCode) return 'Current conditions'
  const baseCode = symbolCode.replace(/_(day|night|polartwilight)$/, '')
  return weatherDescriptions[baseCode] ?? baseCode.replaceAll('_', ' ')
}

async function getWeatherTimeseries(latitude: number, longitude: number) {
  const url = new URL('https://api.met.no/weatherapi/locationforecast/2.0/compact')
  url.searchParams.set('lat', latitude.toFixed(4))
  url.searchParams.set('lon', longitude.toFixed(4))

  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Roamin10/1.0 (+https://www.roamin10.com/)' },
      next: { revalidate: WEATHER_REFRESH_SECONDS },
    })
    if (!response.ok) return null

    const result = await response.json() as LocationForecastResponse
    return result.properties?.timeseries ?? null
  } catch {
    return null
  }
}

export async function getCurrentWeather(latitude: number, longitude: number): Promise<WeatherReading> {
  const timeseries = await getWeatherTimeseries(latitude, longitude)
  const data = timeseries?.[0]?.data
  const details = data?.instant?.details
  if (!data || details?.air_temperature === undefined || details.wind_speed === undefined) return null

  return {
    temperature: details.air_temperature,
    windSpeed: details.wind_speed,
    symbolCode: data.next_1_hours?.summary?.symbol_code
      ?? data.next_6_hours?.summary?.symbol_code
      ?? data.next_12_hours?.summary?.symbol_code,
  }
}

export async function getFiveDayForecast(latitude: number, longitude: number): Promise<DailyWeatherForecast[]> {
  const timeseries = await getWeatherTimeseries(latitude, longitude)
  if (!timeseries) return []

  const days = new Map<string, { temperatures: number[]; symbols: Array<{ hour: number; code: string }> }>()

  for (const entry of timeseries) {
    if (!entry.time) continue
    const temperature = entry.data?.instant?.details?.air_temperature
    if (temperature === undefined) continue

    const date = entry.time.slice(0, 10)
    const hour = new Date(entry.time).getUTCHours()
    const day = days.get(date) ?? { temperatures: [], symbols: [] }
    day.temperatures.push(temperature)

    const symbolCode = entry.data?.next_6_hours?.summary?.symbol_code
      ?? entry.data?.next_1_hours?.summary?.symbol_code
      ?? entry.data?.next_12_hours?.summary?.symbol_code
    if (symbolCode) day.symbols.push({ hour, code: symbolCode })
    days.set(date, day)
  }

  return [...days.entries()]
    .sort(([firstDate], [secondDate]) => firstDate.localeCompare(secondDate))
    .slice(0, 5)
    .map(([date, day]) => {
      const middayCondition = day.symbols.sort((first, second) => Math.abs(first.hour - 12) - Math.abs(second.hour - 12))[0]
      return {
        date,
        high: Math.round(Math.max(...day.temperatures)),
        low: Math.round(Math.min(...day.temperatures)),
        symbolCode: middayCondition?.code,
      }
    })
}
