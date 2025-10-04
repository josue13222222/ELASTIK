import { SensorData, TimeRange } from '../types';

export const generateSensorData = (timeRange: TimeRange): SensorData[] => {
  const sensors = [
    { id: 'cpu', name: 'Procesador Intel Core i7', type: 'cpu' as const },
    { id: 'gpu', name: 'NVIDIA RTX 4080', type: 'gpu' as const },
    { id: 'motherboard', name: 'Placa Base Principal', type: 'motherboard' as const },
    { id: 'storage', name: 'SSD NVMe', type: 'storage' as const }
  ];

  return sensors.map(sensor => {
    // Generate realistic temperature ranges based on sensor type
    const baseTemp = {
      cpu: 45 + Math.random() * 30, // 45-75°C
      gpu: 50 + Math.random() * 35, // 50-85°C
      motherboard: 35 + Math.random() * 25, // 35-60°C
      storage: 30 + Math.random() * 20 // 30-50°C
    }[sensor.type];

    const currentTemp = baseTemp + (Math.random() - 0.5) * 10;
    const maxTemp = currentTemp + Math.random() * 15;
    const minTemp = Math.max(20, currentTemp - Math.random() * 20);
    const avgTemp = (currentTemp + maxTemp + minTemp) / 3;

    // Determine status based on temperature
    let status: 'normal' | 'warning' | 'critical' = 'normal';
    if (currentTemp > 80) status = 'critical';
    else if (currentTemp > 65) status = 'warning';

    // Generate historical readings
    const readings = generateReadings(sensor.id, timeRange, currentTemp);

    return {
      sensorId: sensor.id,
      sensorName: sensor.name,
      sensorType: sensor.type,
      currentTemp: Math.round(currentTemp),
      maxTemp: Math.round(maxTemp),
      minTemp: Math.round(minTemp),
      avgTemp: Math.round(avgTemp),
      status,
      readings
    };
  });
};

const generateReadings = (sensorId: string, timeRange: TimeRange, baseTemp: number) => {
  const now = new Date();
  const readings = [];
  
  const intervals = {
    day: { count: 24, increment: 60 * 60 * 1000 }, // 24 hours, 1 hour intervals
    week: { count: 168, increment: 60 * 60 * 1000 }, // 7 days, 1 hour intervals  
    month: { count: 30, increment: 24 * 60 * 60 * 1000 } // 30 days, 1 day intervals
  };

  const { count, increment } = intervals[timeRange];

  for (let i = 0; i < count; i++) {
    const timestamp = new Date(now.getTime() - (count - i) * increment);
    const variation = (Math.random() - 0.5) * 15; // ±7.5°C variation
    const temperature = Math.max(20, baseTemp + variation);
    
    let status: 'normal' | 'warning' | 'critical' = 'normal';
    if (temperature > 80) status = 'critical';
    else if (temperature > 65) status = 'warning';

    readings.push({
      timestamp,
      temperature: Math.round(temperature),
      sensor: sensorId,
      status
    });
  }

  return readings;
};