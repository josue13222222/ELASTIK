import React from 'react';
import { SensorData, DashboardConfig } from '../types';
import MetricsCards from './MetricsCards';
import ChartContainer from './ChartContainer';
import SensorList from './SensorList';
import AlertsPanel from './AlertsPanel';

interface DashboardProps {
  data: SensorData[];
  config: DashboardConfig;
  onConfigChange: (config: Partial<DashboardConfig>) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, config, onConfigChange }) => {
  const filteredData = data.filter(sensor => 
    config.selectedSensors.includes(sensor.sensorType)
  );

  return (
    <div className="p-6 space-y-6">
      {/* Quick Stats */}
      <MetricsCards data={filteredData} config={config} />

      {/* Time Range Selector */}
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-gray-700">Período:</span>
        {(['day', 'week', 'month'] as const).map((range) => (
          <button
            key={range}
            onClick={() => onConfigChange({ timeRange: range })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              config.timeRange === range
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {range === 'day' ? 'Día' : range === 'week' ? 'Semana' : 'Mes'}
          </button>
        ))}
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <ChartContainer data={filteredData} config={config} onConfigChange={onConfigChange} />
          <SensorList data={filteredData} config={config} />
        </div>
        
        <div className="space-y-6">
          <AlertsPanel data={filteredData} config={config} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;