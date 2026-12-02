export type Place = {
  country: string;
  countryCode: string;
  region: string;
  timezone: string;
};

export const places: Place[] = [
  { country: "Ghana", countryCode: "GH", region: "West Africa", timezone: "Africa/Accra" },
  { country: "Nigeria", countryCode: "NG", region: "West Africa", timezone: "Africa/Lagos" },
  { country: "Kenya", countryCode: "KE", region: "East Africa", timezone: "Africa/Nairobi" },
  { country: "South Africa", countryCode: "ZA", region: "Southern Africa", timezone: "Africa/Johannesburg" },
  { country: "Canada", countryCode: "CA", region: "North America", timezone: "America/Toronto" },
  { country: "United States", countryCode: "US", region: "North America", timezone: "America/Chicago" },
  { country: "Brazil", countryCode: "BR", region: "South America", timezone: "America/Sao_Paulo" },
  { country: "Mexico", countryCode: "MX", region: "North America", timezone: "America/Mexico_City" },
  { country: "United Kingdom", countryCode: "GB", region: "Europe", timezone: "Europe/London" },
  { country: "Spain", countryCode: "ES", region: "Europe", timezone: "Europe/Madrid" },
  { country: "Italy", countryCode: "IT", region: "Europe", timezone: "Europe/Rome" },
  { country: "Germany", countryCode: "DE", region: "Europe", timezone: "Europe/Berlin" },
  { country: "India", countryCode: "IN", region: "South Asia", timezone: "Asia/Kolkata" },
  { country: "Singapore", countryCode: "SG", region: "Southeast Asia", timezone: "Asia/Singapore" },
  { country: "Philippines", countryCode: "PH", region: "Southeast Asia", timezone: "Asia/Manila" },
  { country: "Japan", countryCode: "JP", region: "East Asia", timezone: "Asia/Tokyo" },
  { country: "Australia", countryCode: "AU", region: "Oceania", timezone: "Australia/Sydney" },
  { country: "New Zealand", countryCode: "NZ", region: "Oceania", timezone: "Pacific/Auckland" },
];

export function placeByCountry(country: string | null | undefined) {
  if (!country) return null;
  return places.find((place) => place.country.toLowerCase() === country.toLowerCase()) ?? null;
}
