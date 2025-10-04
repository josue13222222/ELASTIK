import React from 'react';
import { SensorData, DashboardConfig } from '../../types';

interface PieChartProps {
  data: SensorData[];
  config: DashboardConfig;
}

const PieChart: React.FC<PieChartProps> = ({ data, config }) => {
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

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        No hay datos disponibles
      </div>
    );
  }

  const total = data.reduce((sum, sensor) => sum + sensor.currentTemp, 0);
  let cumulativeAngle = 0;
  const center = { x: 150, y: 125 };
  const radius = 80;

  const createArcPath = (startAngle: number, endAngle: number) => {
    const start = {
      x: center.x + radius * Math.cos(startAngle),
      y: center.y + radius * Math.sin(startAngle)
    };
    const end = {
      x: center.x + radius * Math.cos(endAngle),
      y: center.y + radius * Math.sin(endAngle)
    };

    const largeArcFlag = endAngle - startAngle <= Math.PI ? "0" : "1";

    return `M ${center.x} ${center.y} L ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y} Z`;
  };

  return (
    <div className="w-full h-full flex items-center">
      <div className="flex-1">
        <svg viewBox="0 0 300 250" className="w-full h-full">
          {data.map((sensorData, index) => {
            const percentage = (sensorData.currentTemp / total) * 100;
            const angle = (sensorData.currentTemp / total) * 2 * Math.PI;
            const startAngle = cumulativeAngle;
            const endAngle = cumulativeAngle + angle;
            
            const arcPath = createArcPath(startAngle, endAngle);
            
            // Calculate label position
            const labelAngle = startAngle + angle / 2;
            const labelRadius = radius + 30;
            const labelX = center.x + labelRadius * Math.cos(labelAngle);
            const labelY = center.y + labelRadius * Math.sin(labelAngle);
            
            cumulativeAngle += angle;

            return (
              <g key={sensorData.sensorId}>
                <path
                  d={arcPath}
                  fill={colors[sensorData.sensorType as keyof typeof colors]}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                  stroke="#fff"
                  strokeWidth="2"
                />
                
                {/* Percentage label */}
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  className="text-xs font-semibold fill-gray-700"
                >
                  {percentage.toFixed(1)}%
                </text>
              </g>
            );
          })}
          
          {/* Center circle */}
          <circle
            cx={center.x}
            cy={center.y}
            r="40"
            fill="white"
            stroke="#e5e7eb"
            strokeWidth="2"
          />
          
          {/* Center text */}
          <text
            x={center.x}
            y={center.y - 5}
            textAnchor="middle"
            className="text-sm font-semibold fill-gray-900"
          >
            Total
          </text>
          <text
            x={center.x}
            y={center.y + 10}
            textAnchor="middle"
            className="text-xs fill-gray-600"
          >
            {formatTemp(total / data.length)}° avg
          </text>
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex-1 space-y-3 pl-6">
        <h4 className="text-sm font-semibold text-gray-900">Distribución de Temperatura</h4>
        {data.map((sensorData) => {
          const percentage = ((sensorData.currentTemp / total) * 100);
          return (
            <div key={sensorData.sensorId} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[sensorData.sensorType as keyof typeof colors] }}
                />
                <span className="text-sm text-gray-700">{sensorData.sensorName}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  {formatTemp(sensorData.currentTemp)}°{config.temperatureUnit === 'celsius' ? 'C' : 'F'}
                </div>
                <div className="text-xs text-gray-500">
                  {percentage.toFixed(1)}%
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PieChart;