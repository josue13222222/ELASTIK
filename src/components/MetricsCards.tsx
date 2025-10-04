import React from 'react';
import { Thermometer, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { SensorData, DashboardConfig } from '../types';

interface MetricsCardsProps {
  data: SensorData[];
  config: DashboardConfig;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ data, config }) => {
  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  };

  const getOverallStats = () => {
    if (data.length === 0) return { avg: 0, max: 0, min: 100, critical: 0 };
    
    const temps = data.map(s => s.currentTemp);
    const criticalCount = data.filter(s => s.status === 'critical').length;
    
    return {
      avg: temps.reduce((a, b) => a + b, 0) / temps.length,
      max: Math.max(...temps),
      min: Math.min(...temps),
      critical: criticalCount
    };
  };

  const stats = getOverallStats();

  const cards = [
    {
      title: 'Temperatura Promedio',
      value: formatTemp(stats.avg),
      icon: Thermometer,
      color: 'bg-blue-500',
      trend: '+2.1°C vs ayer'
    },
    {
      title: 'Temperatura Máxima',
      value: formatTemp(stats.max),
      icon: TrendingUp,
      color: 'bg-red-500',
      trend: 'Pico detectado'
    },
    {
      title: 'Temperatura Mínima',
      value: formatTemp(stats.min),
      icon: TrendingDown,
      color: 'bg-green-500',
      trend: 'Óptima'
    },
    {
      title: 'Alertas Críticas',
      value: stats.critical.toString(),
      icon: AlertTriangle,
      color: 'bg-orange-500',
      trend: 'Sensores en riesgo'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-indigo-200/50 p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`${card.color} p-3 rounded-xl shadow-lg`}>
                <card.icon className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-indigo-600/80">{card.title}</h3>
            <div className="flex items-baseline space-x-2">
              <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{card.value}</p>
            </div>
            <p className="text-xs text-indigo-500/70 mt-2 font-medium">{card.trend}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;