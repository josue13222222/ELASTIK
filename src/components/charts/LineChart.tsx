import React from 'react';
import { SensorData, DashboardConfig } from '../../types';

interface LineChartProps {
  data: SensorData[];
  config: DashboardConfig;
}

const LineChart: React.FC<LineChartProps> = ({ data, config }) => {
  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return Math.round((temp * 9/5) + 32);
    }
    return Math.round(temp);
  };

  const colors = {
    cpu: '#3B82F6',
    gpu: '#10B981',
    motherboard: '#F59E0B',
    storage: '#8B5CF6'
  };

  // Generate sample points for demonstration
  const generatePath = (sensorData: SensorData, index: number) => {
    const points = 20;
    const width = 600;
    const height = 200;
    const baseTemp = sensorData.currentTemp;
    
    let path = '';
    for (let i = 0; i < points; i++) {
      const x = (i / (points - 1)) * width;
      const variation = Math.sin(i * 0.5 + index) * 10 + Math.random() * 8 - 4;
      const temp = Math.max(20, Math.min(100, baseTemp + variation));
      const y = height - ((temp - 20) / 80) * height;
      
      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    }
    return path;
  };

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No hay datos disponibles
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <svg viewBox="0 0 700 250" className="w-full h-full">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="50" height="25" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 25" fill="none" stroke="#f3f4f6" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="600" height="200" fill="url(#grid)" x="50" y="25"/>
        
        {/* Y-axis labels */}
        {[20, 40, 60, 80, 100].map((temp, i) => (
          <g key={temp}>
            <text x="40" y={225 - (i * 40)} textAnchor="end" className="text-xs fill-gray-500">
              {formatTemp(temp)}°
            </text>
            <line x1="45" y1={225 - (i * 40)} x2="650" y2={225 - (i * 40)} stroke="#f3f4f6" strokeWidth="1"/>
          </g>
        ))}
        
        {/* Data lines */}
        {data.map((sensorData, index) => (
          <g key={sensorData.sensorId}>
            <path
              d={generatePath(sensorData, index)}
              fill="none"
              stroke={colors[sensorData.sensorType as keyof typeof colors]}
              strokeWidth="2"
              className="drop-shadow-sm"
              transform="translate(50, 25)"
            />
            
            {/* Current value point */}
            <circle
              cx={590 + 50}
              cy={25 + 200 - ((sensorData.currentTemp - 20) / 80) * 200}
              r="4"
              fill={colors[sensorData.sensorType as keyof typeof colors]}
              className="drop-shadow-sm"
            />
          </g>
        ))}
        
        {/* X-axis */}
        <line x1="50" y1="225" x2="650" y2="225" stroke="#e5e7eb" strokeWidth="1"/>
        
        {/* X-axis labels */}
        {['00:00', '06:00', '12:00', '18:00', '24:00'].map((time, i) => (
          <text key={time} x={50 + (i * 150)} y="245" textAnchor="middle" className="text-xs fill-gray-500">
            {time}
          </text>
        ))}
      </svg>
      
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        {data.map((sensorData) => (
          <div key={sensorData.sensorId} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors[sensorData.sensorType as keyof typeof colors] }}
            />
            <span className="text-sm text-gray-600">{sensorData.sensorName}</span>
            <span className="text-sm font-medium text-gray-900">
              {formatTemp(sensorData.currentTemp)}°{config.temperatureUnit === 'celsius' ? 'C' : 'F'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LineChart;