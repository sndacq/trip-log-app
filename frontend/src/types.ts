export interface Column {
  id: 'currentLocation' | 'pickupLocation' | 'dropoffLocation' | 'hours';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

export interface LogEntryData {
  id?: string;
  currentLocation: string;
  pickupLocation: string;
  dropoffLocation: string;
  hours: number;
}