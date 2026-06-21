import type { LineString } from 'geojson';

export interface Column {
  id: 'pickupLocation' | 'dropoffLocation' | 'hours';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

export type Coordinate = {
  longitude: number;
  latitude: number;
};

export interface LocationData {
  name: string;
  value: string;
  coordinates: Coordinate
}

export interface LogEntryData {
  id?: string;
  pickupLocation: LocationData;
  dropoffLocation: LocationData;
  hours: number;
}

export interface RouteStop {
  id: string;
  label: string;
  longitude: number;
  latitude: number;
}

export interface Route {
  id?: number;
  name: string;
  distance?: number;
  duration?: number;
  geometry: LineString;
  stops: RouteStop[];
}
