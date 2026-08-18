import type { WeatherResponse, SoilResponse, SatelliteResponse } from '../types/report';

export interface GeocodeResult {
  displayName: string;
  lat: number;
  lon: number;
  type: string;
}

async function apiGet<T>(path: string, params: Record<string, string>): Promise<T> {
  const url = new URL(path, window.location.origin);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString());
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `API error ${res.status}`);
  }
  return res.json();
}

export function fetchWeatherData(lat: number, lon: number): Promise<WeatherResponse> {
  return apiGet('/api/weather', { lat: String(lat), lon: String(lon) });
}

export function fetchSoilData(lat: number, lon: number): Promise<SoilResponse> {
  return apiGet('/api/soil', { lat: String(lat), lon: String(lon) });
}

export function fetchSatelliteData(lat: number, lon: number): Promise<SatelliteResponse> {
  return apiGet('/api/satellite', { lat: String(lat), lon: String(lon) });
}

export function fetchGeocodeResults(query: string): Promise<GeocodeResult[]> {
  return apiGet('/api/geocode', { q: query });
}

export function fetchLocationName(lat: number, lon: number): Promise<string> {
  return apiGet<{ name: string }>('/api/geocode', {
    lat: String(lat),
    lon: String(lon),
  }).then((r) => r.name);
}

export async function fetchFullReport(lat: number, lon: number) {
  const [weather, soil, satellite, locationName] = await Promise.all([
    fetchWeatherData(lat, lon),
    fetchSoilData(lat, lon),
    fetchSatelliteData(lat, lon),
    fetchLocationName(lat, lon).catch(() => null),
  ]);

  return { weather, soil, satellite, locationName };
}
