export type Region = 'Americas' | 'Europe' | 'Africa' | 'Asia' | 'Oceania'

export type Country = {
  name: string
  region: Region
  lat: number
  lng: number
}

/** 59 countries visited — approximate centroids for the globe. */
export const countries: Country[] = [
  // Americas (14)
  { name: 'Canada', region: 'Americas', lat: 56.1, lng: -106.3 },
  { name: 'United States', region: 'Americas', lat: 39.8, lng: -98.5 },
  { name: 'Mexico', region: 'Americas', lat: 23.6, lng: -102.5 },
  { name: 'Dominican Republic', region: 'Americas', lat: 18.7, lng: -70.2 },
  { name: 'Cuba', region: 'Americas', lat: 21.5, lng: -80.0 },
  { name: 'Nicaragua', region: 'Americas', lat: 12.9, lng: -85.2 },
  { name: 'Panama', region: 'Americas', lat: 8.5, lng: -80.1 },
  { name: 'Costa Rica', region: 'Americas', lat: 9.9, lng: -84.1 },
  { name: 'Colombia', region: 'Americas', lat: 4.6, lng: -74.3 },
  { name: 'Ecuador', region: 'Americas', lat: -1.8, lng: -78.2 },
  { name: 'Peru', region: 'Americas', lat: -9.2, lng: -75.0 },
  { name: 'Guatemala', region: 'Americas', lat: 15.8, lng: -90.2 },
  { name: 'El Salvador', region: 'Americas', lat: 13.8, lng: -88.9 },
  { name: 'Belize', region: 'Americas', lat: 17.2, lng: -88.5 },
  // Europe (17)
  { name: 'Iceland', region: 'Europe', lat: 64.9, lng: -19.0 },
  { name: 'Ireland', region: 'Europe', lat: 53.1, lng: -8.0 },
  { name: 'Norway', region: 'Europe', lat: 60.5, lng: 8.5 },
  { name: 'Lithuania', region: 'Europe', lat: 55.2, lng: 24.0 },
  { name: 'France', region: 'Europe', lat: 46.2, lng: 2.2 },
  { name: 'Netherlands', region: 'Europe', lat: 52.1, lng: 5.3 },
  { name: 'Spain', region: 'Europe', lat: 40.5, lng: -3.7 },
  { name: 'Portugal', region: 'Europe', lat: 39.4, lng: -8.2 },
  { name: 'Italy', region: 'Europe', lat: 41.9, lng: 12.6 },
  { name: 'Belgium', region: 'Europe', lat: 50.5, lng: 4.5 },
  { name: 'Switzerland', region: 'Europe', lat: 46.8, lng: 8.2 },
  { name: 'England', region: 'Europe', lat: 52.4, lng: -1.2 },
  { name: 'Greece', region: 'Europe', lat: 39.1, lng: 22.9 },
  { name: 'Turkey', region: 'Europe', lat: 39.0, lng: 35.2 },
  { name: 'Bulgaria', region: 'Europe', lat: 42.7, lng: 25.5 },
  { name: 'Hungary', region: 'Europe', lat: 47.2, lng: 19.5 },
  { name: 'Austria', region: 'Europe', lat: 47.6, lng: 14.1 },
  // Africa (10)
  { name: 'Morocco', region: 'Africa', lat: 31.8, lng: -7.1 },
  { name: 'Egypt', region: 'Africa', lat: 26.8, lng: 30.8 },
  { name: 'South Africa', region: 'Africa', lat: -29.0, lng: 25.0 },
  { name: 'Namibia', region: 'Africa', lat: -22.9, lng: 18.5 },
  { name: 'Zimbabwe', region: 'Africa', lat: -19.0, lng: 29.2 },
  { name: 'Zambia', region: 'Africa', lat: -13.1, lng: 27.8 },
  { name: 'Botswana', region: 'Africa', lat: -22.3, lng: 24.7 },
  { name: 'Ethiopia', region: 'Africa', lat: 9.1, lng: 40.5 },
  { name: 'Kenya', region: 'Africa', lat: 0.0, lng: 37.9 },
  { name: 'Tanzania', region: 'Africa', lat: -6.4, lng: 34.9 },
  // Asia (15)
  { name: 'Pakistan', region: 'Asia', lat: 30.4, lng: 69.3 },
  { name: 'Oman', region: 'Asia', lat: 21.5, lng: 55.9 },
  { name: 'United Arab Emirates', region: 'Asia', lat: 23.4, lng: 53.8 },
  { name: 'Sri Lanka', region: 'Asia', lat: 7.9, lng: 80.8 },
  { name: 'Japan', region: 'Asia', lat: 36.2, lng: 138.3 },
  { name: 'China', region: 'Asia', lat: 35.9, lng: 104.2 },
  { name: 'South Korea', region: 'Asia', lat: 36.0, lng: 127.8 },
  { name: 'Hong Kong', region: 'Asia', lat: 22.3, lng: 114.2 },
  { name: 'Maldives', region: 'Asia', lat: 3.2, lng: 73.2 },
  { name: 'Malaysia', region: 'Asia', lat: 4.2, lng: 101.9 },
  { name: 'Singapore', region: 'Asia', lat: 1.4, lng: 103.8 },
  { name: 'Indonesia', region: 'Asia', lat: -2.5, lng: 118.0 },
  { name: 'Thailand', region: 'Asia', lat: 15.9, lng: 100.9 },
  { name: 'East Timor', region: 'Asia', lat: -8.9, lng: 125.7 },
  { name: 'Philippines', region: 'Asia', lat: 12.9, lng: 121.8 },
  // Oceania (3)
  { name: 'Australia', region: 'Oceania', lat: -25.3, lng: 133.8 },
  { name: 'New Zealand', region: 'Oceania', lat: -40.9, lng: 174.9 },
  { name: 'French Polynesia', region: 'Oceania', lat: -17.7, lng: -149.4 },
]

export const regions: Region[] = ['Americas', 'Europe', 'Africa', 'Asia', 'Oceania']

export const regionCounts: Record<Region, number> = {
  Americas: 14,
  Europe: 17,
  Africa: 10,
  Asia: 15,
  Oceania: 3,
}
