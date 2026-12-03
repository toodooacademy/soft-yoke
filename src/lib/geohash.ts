const BASE32 = "0123456789bcdefghjkmnpqrstuvwxyz";

export const CELL_PRECISION = 5;

export type CellCenter = { lat: number; lng: number };

export function encodeGeohash(latitude: number, longitude: number, precision = CELL_PRECISION) {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return "";
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return "";
  let latMin = -90;
  let latMax = 90;
  let lngMin = -180;
  let lngMax = 180;
  let hash = "";
  let bit = 0;
  let value = 0;
  let even = true;
  while (hash.length < precision) {
    if (even) {
      const mid = (lngMin + lngMax) / 2;
      if (longitude >= mid) {
        value = (value << 1) + 1;
        lngMin = mid;
      } else {
        value <<= 1;
        lngMax = mid;
      }
    } else {
      const mid = (latMin + latMax) / 2;
      if (latitude >= mid) {
        value = (value << 1) + 1;
        latMin = mid;
      } else {
        value <<= 1;
        latMax = mid;
      }
    }
    even = !even;
    bit += 1;
    if (bit === 5) {
      hash += BASE32[value];
      bit = 0;
      value = 0;
    }
  }
  return hash;
}

export function decodeCell(hash: string): { latMin: number; latMax: number; lngMin: number; lngMax: number } | null {
  const cell = hash.trim().toLowerCase();
  if (!cell || [...cell].some((char) => !BASE32.includes(char))) return null;
  let latMin = -90;
  let latMax = 90;
  let lngMin = -180;
  let lngMax = 180;
  let even = true;
  for (const char of cell) {
    const index = BASE32.indexOf(char);
    for (let mask = 16; mask > 0; mask >>= 1) {
      if (even) {
        const mid = (lngMin + lngMax) / 2;
        if (index & mask) lngMin = mid;
        else lngMax = mid;
      } else {
        const mid = (latMin + latMax) / 2;
        if (index & mask) latMin = mid;
        else latMax = mid;
      }
      even = !even;
    }
  }
  return { latMin, latMax, lngMin, lngMax };
}

export function cellCenter(hash: string): CellCenter | null {
  const bounds = decodeCell(hash);
  if (!bounds) return null;
  return {
    lat: (bounds.latMin + bounds.latMax) / 2,
    lng: (bounds.lngMin + bounds.lngMax) / 2,
  };
}

/** Accept a geohash and keep only a precision-5 cell. Reject coordinates and anything else. */
export function coarsenGeohash(input: string): string | null {
  const cell = input.trim().toLowerCase();
  if (!/^[0123456789bcdefghjkmnpqrstuvwxyz]{5,12}$/.test(cell)) return null;
  return cell.slice(0, CELL_PRECISION);
}

export function haversineMiles(a: CellCenter, b: CellCenter) {
  const radius = 3958.7613;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const dLat = lat2 - lat1;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * radius * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function cellsWithinRadius(originCell: string, radiusMiles: number) {
  const origin = cellCenter(originCell);
  if (!origin) return [];
  const latPad = radiusMiles / 69 + 0.08;
  const lngDenom = Math.max(0.2, Math.cos((origin.lat * Math.PI) / 180));
  const lngPad = radiusMiles / (69 * lngDenom) + 0.08;
  const step = 0.01;
  const cells = new Set<string>([originCell]);
  for (let lat = origin.lat - latPad; lat <= origin.lat + latPad; lat += step) {
    for (let lng = origin.lng - lngPad; lng <= origin.lng + lngPad; lng += step) {
      const cell = encodeGeohash(lat, lng, CELL_PRECISION);
      if (!cell) continue;
      const center = cellCenter(cell);
      if (center && haversineMiles(origin, center) <= radiusMiles + 0.001) cells.add(cell);
    }
  }
  return [...cells];
}
