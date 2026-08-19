import { create } from 'zustand';
import type { Feature, Polygon } from 'geojson';
import type { WeatherResponse, SoilResponse, SatelliteResponse } from '../types/report';

export interface FarmBoundary {
  polygon: Feature<Polygon>;
  areaHectares: number;
  areaAcres: number;
  centroid: [number, number];
  isValid: boolean;
}

export type ReportTab = 'soil' | 'weather' | 'satellite';

interface FarmState {
  boundary: FarmBoundary | null;
  locationName: string | null;
  showReport: boolean;
  activeTab: ReportTab;
  isLoadingReport: boolean;
  reportError: string | null;
  weather: WeatherResponse | null;
  soil: SoilResponse | null;
  satellite: SatelliteResponse | null;
  weatherError: string | null;
  soilError: string | null;
  satelliteError: string | null;

  setBoundary: (boundary: FarmBoundary | null) => void;
  setLocationName: (name: string | null) => void;
  setShowReport: (show: boolean) => void;
  setActiveTab: (tab: ReportTab) => void;
  setReportData: (data: {
    weather: WeatherResponse | null;
    soil: SoilResponse | null;
    satellite: SatelliteResponse | null;
    weatherError?: string | null;
    soilError?: string | null;
    satelliteError?: string | null;
    locationName?: string;
  }) => void;
  setLoadingReport: (loading: boolean) => void;
  setReportError: (error: string | null) => void;
  resetReport: () => void;
}

export const useFarmStore = create<FarmState>((set) => ({
  boundary: null,
  locationName: null,
  showReport: false,
  activeTab: 'soil',
  isLoadingReport: false,
  reportError: null,
  weather: null,
  soil: null,
  satellite: null,
  weatherError: null,
  soilError: null,
  satelliteError: null,

  setBoundary: (boundary) => set({ boundary }),
  setLocationName: (locationName) => set({ locationName }),
  setShowReport: (showReport) => set({ showReport }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setReportData: (data) =>
    set({
      weather: data.weather,
      soil: data.soil,
      satellite: data.satellite,
      weatherError: data.weatherError ?? null,
      soilError: data.soilError ?? null,
      satelliteError: data.satelliteError ?? null,
      locationName: data.locationName ?? null,
      reportError: null,
    }),
  setLoadingReport: (isLoadingReport) => set({ isLoadingReport }),
  setReportError: (reportError) => set({ reportError }),
  resetReport: () =>
    set({
      showReport: false,
      weather: null,
      soil: null,
      satellite: null,
      weatherError: null,
      soilError: null,
      satelliteError: null,
      reportError: null,
      isLoadingReport: false,
    }),
}));
