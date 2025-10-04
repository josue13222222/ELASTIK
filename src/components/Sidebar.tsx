import React from 'react';
import { X, Thermometer, RefreshCw, Bell, Palette } from 'lucide-react';
import { DashboardConfig, ChartType } from '../types';

interface SidebarProps {
  isOpen: boolean;
  config: DashboardConfig;
  onConfigChange: (config: Partial<DashboardConfig>) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, config, onConfigChange, onClose }) => {
  if (!isOpen) return null;

  const sensorOptions = [
    { id: 'cpu', name: 'CPU', icon: '🔥' },
    { id: 'gpu', name: 'GPU', icon: '🎮' },
    { id: 'motherboard', name: 'Placa Base', icon: '⚡' },
    { id: 'storage', name: 'Almacenamiento', icon: '💾' }
  ];

  const chartTypeOptions: { value: ChartType; label: string }[] = [
    { value: 'line', label: 'Gráfico de Líneas' },
    { value: 'bar', label: 'Gráfico de Barras' },
    { value: 'pie', label: 'Gráfico Circular' }
  ];

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white/90 backdrop-blur-xl shadow-2xl border-l border-indigo-200/50 z-50 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-indigo-200/50 bg-gradient-to-r from-indigo-50 to-purple-50">
        <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Configuración</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Sensores */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg shadow-md">
              <Thermometer className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Sensores Activos</h3>
          </div>
          <div className="space-y-3">
            {sensorOptions.map((sensor) => (
              <label key={sensor.id} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={config.selectedSensors.includes(sensor.id)}
                  onChange={(e) => {
                    const newSelected = e.target.checked
                      ? [...config.selectedSensors, sensor.id]
                      : config.selectedSensors.filter(s => s !== sensor.id);
                    onConfigChange({ selectedSensors: newSelected });
                  }}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-lg">{sensor.icon}</span>
                <span className="text-sm font-semibold text-indigo-700">{sensor.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tipo de Gráfico */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg shadow-md">
              <Palette className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Tipo de Gráfico</h3>
          </div>
          <div className="space-y-2">
            {chartTypeOptions.map((option) => (
              <label key={option.value} className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="chartType"
                  value={option.value}
                  checked={config.chartType === option.value}
                  onChange={() => onConfigChange({ chartType: option.value })}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm font-semibold text-emerald-700">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Actualización */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-md">
              <RefreshCw className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Actualización</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-purple-700 mb-2">
                Intervalo (segundos)
              </label>
              <select
                value={config.refreshInterval / 1000}
                onChange={(e) => onConfigChange({ refreshInterval: parseInt(e.target.value) * 1000 })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="1">1 segundo</option>
                <option value="5">5 segundos</option>
                <option value="10">10 segundos</option>
                <option value="30">30 segundos</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-700 mb-2">
                Unidad de Temperatura
              </label>
              <select
                value={config.temperatureUnit}
                onChange={(e) => onConfigChange({ temperatureUnit: e.target.value as 'celsius' | 'fahrenheit' })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Alertas */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-md">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Alertas</h3>
          </div>
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={config.showAlerts}
              onChange={(e) => onConfigChange({ showAlerts: e.target.checked })}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm font-semibold text-orange-700">Mostrar alertas críticas</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;