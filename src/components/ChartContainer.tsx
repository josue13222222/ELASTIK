import React from 'react';
import { SensorData, DashboardConfig } from '../types';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import PieChart from './charts/PieChart';

interface ChartContainerProps {
  data: SensorData[];
  config: DashboardConfig;
  onConfigChange: (config: Partial<DashboardConfig>) => void;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ data, config, onConfigChange }) => {
  const renderChart = () => {
    switch (config.chartType) {
      case 'line':
        return <LineChart data={data} config={config} />;
      case 'bar':
        return <BarChart data={data} config={config} />;
      case 'pie':
        return <PieChart data={data} config={config} />;
      default:
        return <LineChart data={data} config={config} />;
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-indigo-200/50 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Análisis Temporal - {config.timeRange === 'day' ? 'Día' : config.timeRange === 'week' ? 'Semana' : 'Mes'}
        </h3>
        
        <div className="flex items-center space-x-2">
          {(['line', 'bar', 'pie'] as const).map((type) => (
            <button
              key={type}
              onClick={() => onConfigChange({ chartType: type })}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 ${
                config.chartType === type
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                  : 'text-indigo-600 hover:bg-indigo-50 hover:scale-105'
              }`}
            >
              {type === 'line' ? 'Línea' : type === 'bar' ? 'Barras' : 'Pastel'}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80">
        {renderChart()}
      </div>
    </div>
  );
};

export default ChartContainer;