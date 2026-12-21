export const WEATHER_REFRESH_SECONDS = 10_800

export type WeatherReading = {
  temperature: number
  windSpeed: number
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

export function describeWeather(symbolCode?: string) {
  if (!symbolCode) return 'Current conditions'
  const baseCode = symbolCode.replace(/_(day|night|polartwilight)$/, '')
  return weatherDescriptions[baseCode] ?? baseCode.replaceAll('_', ' ')
}

export async function getCurrentWeather(latitude: number, longitude: number): Promise<WeatherReading> {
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
