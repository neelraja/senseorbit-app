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

  setBoundary: (boundary: FarmBoundary | null) => void;
  setLocationName: (name: string | null) => void;
  setShowReport: (show: boolean) => void;
  setActiveTab: (tab: ReportTab) => void;
  setReportData: (data: {
    weather: WeatherResponse;
    soil: SoilResponse;
    satellite: SatelliteResponse;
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

  setBoundary: (boundary) => set({ boundary }),
  setLocationName: (locationName) => set({ locationName }),
  setShowReport: (showReport) => set({ showReport }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setReportData: (data) =>
    set({
      weather: data.weather,
      soil: data.soil,
      satellite: data.satellite,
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
      reportError: null,
      isLoadingReport: false,
    }),
}));
