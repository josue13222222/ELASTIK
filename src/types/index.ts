export interface SensorReading {
  timestamp: Date;
  temperature: number;
  sensor: string;
  status: 'normal' | 'warning' | 'critical';
}

export interface SensorData {
  sensorId: string;
  sensorName: string;
  sensorType: 'cpu' | 'gpu' | 'motherboard' | 'storage';
  currentTemp: number;
  maxTemp: number;
  minTemp: number;
  avgTemp: number;
  status: 'normal' | 'warning' | 'critical';
  readings: SensorReading[];
}

export type ChartType = 'line' | 'bar' | 'pie';
export type TimeRange = 'day' | 'week' | 'month';
export type TemperatureUnit = 'celsius' | 'fahrenheit';

export interface DashboardConfig {
  timeRange: TimeRange;
  chartType: ChartType;
  selectedSensors: string[];
  refreshInterval: number;
  temperatureUnit: TemperatureUnit;
  showAlerts: boolean;
}