import { CELL_PRECISION, encodeGeohash } from "@/lib/geohash";

type Place = { names: string[]; zips?: string[]; cell: string };

function cell(lat: number, lng: number) {
  return encodeGeohash(lat, lng, CELL_PRECISION);
}

/**
 * Public city and ZIP centers. Lookup returns a coarse cell and nothing else.
 * The query itself is never stored.
 */
const places: Place[] = [
  { names: ["torrance", "torrance ca", "south bay", "los angeles south bay", "south bay los angeles"], zips: ["90501", "90502", "90503", "90504", "90505"], cell: cell(33.8358, -118.3406) },
  { names: ["redondo beach", "redondo beach ca", "redondo"], zips: ["90277", "90278"], cell: cell(33.8492, -118.3884) },
  { names: ["manhattan beach", "manhattan beach ca"], zips: ["90266"], cell: cell(33.8847, -118.4109) },
  { names: ["hermosa beach", "hermosa beach ca"], zips: ["90254"], cell: cell(33.8622, -118.3995) },
  { names: ["gardena", "gardena ca"], zips: ["90247", "90248", "90249"], cell: cell(33.8884, -118.3089) },
  { names: ["hawthorne", "hawthorne ca"], zips: ["90250"], cell: cell(33.9164, -118.3526) },
  { names: ["lawndale", "lawndale ca"], zips: ["90260"], cell: cell(33.8872, -118.3526) },
  { names: ["carson", "carson ca"], zips: ["90745", "90746"], cell: cell(33.8314, -118.282) },
  { names: ["el segundo", "el segundo ca"], zips: ["90245"], cell: cell(33.9192, -118.4165) },
  { names: ["lomita", "lomita ca"], zips: ["90717"], cell: cell(33.7922, -118.3151) },
  { names: ["inglewood", "inglewood ca"], zips: ["90301", "90302", "90303", "90304", "90305"], cell: cell(33.9617, -118.3531) },
  { names: ["compton", "compton ca"], zips: ["90220", "90221"], cell: cell(33.8958, -118.2201) },
  { names: ["long beach", "long beach ca"], zips: ["90802", "90803", "90804", "90813"], cell: cell(33.7701, -118.1937) },
  { names: ["los angeles", "los angeles ca", "la"], zips: ["90012", "90015"], cell: cell(34.0522, -118.2437) },
  { names: ["new york", "new york ny", "nyc"], zips: ["10001"], cell: cell(40.7128, -74.006) },
  { names: ["chicago", "chicago il"], zips: ["60601"], cell: cell(41.8781, -87.6298) },
  { names: ["toronto", "toronto on"], cell: cell(43.6532, -79.3832) },
  { names: ["mexico city", "ciudad de mexico"], cell: cell(19.4326, -99.1332) },
  { names: ["sao paulo", "são paulo"], cell: cell(-23.5558, -46.6396) },
  { names: ["london", "london uk"], cell: cell(51.5074, -0.1278) },
  { names: ["madrid"], cell: cell(40.4168, -3.7038) },
  { names: ["rome", "roma"], cell: cell(41.9028, 12.4964) },
  { names: ["berlin"], cell: cell(52.52, 13.405) },
  { names: ["accra"], cell: cell(5.6037, -0.187) },
  { names: ["lagos"], cell: cell(6.5244, 3.3792) },
  { names: ["nairobi"], cell: cell(-1.2921, 36.8219) },
  { names: ["johannesburg"], cell: cell(-26.2041, 28.0473) },
  { names: ["mumbai"], cell: cell(19.076, 72.8777) },
  { names: ["singapore"], cell: cell(1.3521, 103.8198) },
  { names: ["manila"], cell: cell(14.5995, 120.9842) },
  { names: ["tokyo"], cell: cell(35.6762, 139.6503) },
  { names: ["sydney"], cell: cell(-33.8688, 151.2093) },
  { names: ["auckland"], cell: cell(-36.8509, 174.7645) },
];

export function cellForPlace(input: string): string | null {
  const raw = input.trim().toLowerCase();
  if (!raw || raw.length > 80) return null;
  const query = raw.replace(/,/g, " ").replace(/\s+/g, " ").trim();
  const zip = query.match(/\b(\d{5})(?:-\d{4})?\b/);
  if (zip) {
    const byZip = places.find((place) => place.zips?.includes(zip[1]));
    if (byZip) return byZip.cell;
  }
  const head = raw.split(",")[0]?.trim().replace(/\s+/g, " ") ?? "";
  const candidates = new Set([query, head].filter(Boolean));
  const byName = places.find((place) => place.names.some((name) => candidates.has(name)));
  return byName?.cell ?? null;
}
