export interface Column {
  id: 'current_location' | 'pickup_location' | 'dropoff_location' | 'hours';
  label: string;
  minWidth?: number;
  align?: 'right';
  format?: (value: number) => string;
}

export interface LogEntry {
  id: string;
  current_location: string;
  pickup_location: string;
  dropoff_location: string;
  hours: number;
}