import React from 'react';
import { SensorData, DashboardConfig } from '../../types';

interface BarChartProps {
  data: SensorData[];
  config: DashboardConfig;
}

const BarChart: React.FC<BarChartProps> = ({ data, config }) => {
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

  const maxTemp = Math.max(...data.map(s => s.currentTemp), 100);
  const barWidth = data.length > 0 ? Math.min(80, 400 / data.length) : 80;
  const spacing = 20;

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
        {[0, 25, 50, 75, 100].map((temp, i) => (
          <g key={temp}>
            <text x="40" y={225 - (i * 40)} textAnchor="end" className="text-xs fill-gray-500">
              {formatTemp(temp)}°
            </text>
            <line x1="45" y1={225 - (i * 40)} x2="650" y2={225 - (i * 40)} stroke="#f3f4f6" strokeWidth="1"/>
          </g>
        ))}
        
        {/* Bars */}
        {data.map((sensorData, index) => {
          const barHeight = (sensorData.currentTemp / maxTemp) * 200;
          const x = 50 + (index * (barWidth + spacing)) + spacing;
          const y = 225 - barHeight;
          
          return (
            <g key={sensorData.sensorId}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={colors[sensorData.sensorType as keyof typeof colors]}
                className="drop-shadow-sm hover:opacity-80 transition-opacity"
                rx="4"
              />
              
              {/* Value label on top of bar */}
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                className="text-sm font-semibold fill-gray-700"
              >
                {formatTemp(sensorData.currentTemp)}°
              </text>
              
              {/* Sensor name */}
              <text
                x={x + barWidth / 2}
                y={245}
                textAnchor="middle"
                className="text-xs fill-gray-600"
              >
                {sensorData.sensorName}
              </text>
            </g>
          );
        })}
        
        {/* Y-axis */}
        <line x1="50" y1="25" x2="50" y2="225" stroke="#e5e7eb" strokeWidth="2"/>
        
        {/* X-axis */}
        <line x1="50" y1="225" x2="650" y2="225" stroke="#e5e7eb" strokeWidth="2"/>
      </svg>
      
      {/* Status indicators */}
      <div className="flex items-center justify-center space-x-6 mt-4">
        {data.map((sensorData) => (
          <div key={sensorData.sensorId} className="flex items-center space-x-2">
            <div 
              className={`w-2 h-2 rounded-full ${
                sensorData.status === 'critical' ? 'bg-red-500' :
                sensorData.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
              }`}
            />
            <span className="text-sm text-gray-600">
              {sensorData.sensorName}: {sensorData.status === 'critical' ? 'Crítico' : 
                sensorData.status === 'warning' ? 'Advertencia' : 'Normal'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;