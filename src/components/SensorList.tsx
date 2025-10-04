import React from 'react';
import { Thermometer, Cpu, HardDrive, Zap } from 'lucide-react';
import { SensorData, DashboardConfig } from '../types';

interface SensorListProps {
  data: SensorData[];
  config: DashboardConfig;
}

const SensorList: React.FC<SensorListProps> = ({ data, config }) => {
  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'cpu': return Cpu;
      case 'gpu': return Zap;
      case 'motherboard': return Thermometer;
      case 'storage': return HardDrive;
      default: return Thermometer;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-50';
      case 'warning': return 'text-yellow-600 bg-yellow-50';
      case 'normal': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'critical': return 'Crítico';
      case 'warning': return 'Advertencia';
      case 'normal': return 'Normal';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-indigo-200/50">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Estado Detallado de Sensores</h3>
        <p className="text-sm text-indigo-600/70 mt-1">Monitoreo en tiempo real de todos los componentes</p>
      </div>
      
      <div className="divide-y divide-gray-100">
        {data.map((sensor) => {
          const Icon = getIcon(sensor.sensorType);
          
          return (
            <div key={sensor.sensorId} className="p-6 hover:bg-indigo-50/30 transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">{sensor.sensorName}</h4>
                    <p className="text-xs text-gray-500 capitalize">{sensor.sensorType}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {formatTemp(sensor.currentTemp)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Min: {formatTemp(sensor.minTemp)} | Max: {formatTemp(sensor.maxTemp)}
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(sensor.status)}`}>
                    {getStatusText(sensor.status)}
                  </div>
                </div>
              </div>
              
              {/* Temperature bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>0°</span>
                  <span>Promedio: {formatTemp(sensor.avgTemp)}</span>
                  <span>100°</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      sensor.status === 'critical' ? 'bg-red-500' :
                      sensor.status === 'warning' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min((sensor.currentTemp / 100) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {data.length === 0 && (
        <div className="p-12 text-center">
          <Thermometer className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No hay sensores activos</p>
          <p className="text-sm text-gray-400">Configure los sensores en el panel de configuración</p>
        </div>
      )}
    </div>
  );
};

export default SensorList;