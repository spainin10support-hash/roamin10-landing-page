export const CJ_DEEPLINK = 'https://www.anrdoezrs.net/click-101704146-15734754?url='
export function flightsUrl(slug: string, airport: string) {
  const airportCode = airport.split(/[ /]/)[0].toLowerCase()
  return `https://www.skyscanner.net/flights-to/${airportCode}/cheap-flights-to-${slug}-airport.html`
}
export const HOTELS_HOME_URL = 'https://www.tkqlhce.com/tn83vpyvpxCEDEKDHEHJCEIKGHKIH'
export const CAR_HIRE_URL = 'https://www.anrdoezrs.net/q879iqzwqyDFEFLEIFIKDFLFGGLHE'
export const HOTEL_OPEN_MODE: 'deeplink' | 'evergreen' = 'deeplink'

export function hotelUrl(hotelName: string, city: string) {
  return `${CJ_DEEPLINK}${encodeURIComponent(`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${hotelName} ${city}`)}`)}`
}

export function cityHotelsUrl(city: string) {
  return hotelUrl('', city)
}
