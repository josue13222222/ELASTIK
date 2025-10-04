import React, { useState } from 'react';
import { Map, Thermometer, Zap, Cpu, HardDrive, RefreshCw, Maximize2 } from 'lucide-react';
import { SensorData, DashboardConfig } from '../types';

interface HeatMapPanelProps {
  data: SensorData[];
  config: DashboardConfig;
}

interface HeatPoint {
  x: number;
  y: number;
  temperature: number;
  sensorType: string;
  sensorName: string;
  intensity: number;
}

const HeatMapPanel: React.FC<HeatMapPanelProps> = ({ data, config }) => {
  const [selectedZone, setSelectedZone] = useState<HeatPoint | null>(null);
  const [viewMode, setViewMode] = useState<'laptop' | 'grid'>('laptop');

  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  };

  // Generate heat points for laptop layout
  const generateLaptopHeatPoints = (): HeatPoint[] => {
    const points: HeatPoint[] = [];
    
    // CPU area (center-left)
    const cpuSensor = data.find(s => s.sensorType === 'cpu');
    if (cpuSensor) {
      points.push({
        x: 35,
        y: 45,
        temperature: cpuSensor.currentTemp,
        sensorType: 'cpu',
        sensorName: cpuSensor.sensorName,
        intensity: Math.min(cpuSensor.currentTemp / 100, 1)
      });
    }

    // GPU area (center-right)
    const gpuSensor = data.find(s => s.sensorType === 'gpu');
    if (gpuSensor) {
      points.push({
        x: 65,
        y: 40,
        temperature: gpuSensor.currentTemp,
        sensorType: 'gpu',
        sensorName: gpuSensor.sensorName,
        intensity: Math.min(gpuSensor.currentTemp / 100, 1)
      });
    }

    // Motherboard area (bottom-center)
    const mbSensor = data.find(s => s.sensorType === 'motherboard');
    if (mbSensor) {
      points.push({
        x: 50,
        y: 70,
        temperature: mbSensor.currentTemp,
        sensorType: 'motherboard',
        sensorName: mbSensor.sensorName,
        intensity: Math.min(mbSensor.currentTemp / 100, 1)
      });
    }

    // Storage area (top-right)
    const storageSensor = data.find(s => s.sensorType === 'storage');
    if (storageSensor) {
      points.push({
        x: 75,
        y: 25,
        temperature: storageSensor.currentTemp,
        sensorType: 'storage',
        sensorName: storageSensor.sensorName,
        intensity: Math.min(storageSensor.currentTemp / 100, 1)
      });
    }

    return points;
  };

  // Generate grid heat points
  const generateGridHeatPoints = (): HeatPoint[] => {
    const points: HeatPoint[] = [];
    const gridSize = 8;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const baseTemp = 30 + Math.random() * 40;
        const x = (i / (gridSize - 1)) * 100;
        const y = (j / (gridSize - 1)) * 100;
        
        points.push({
          x,
          y,
          temperature: baseTemp,
          sensorType: 'grid',
          sensorName: `Zona ${i}-${j}`,
          intensity: Math.min(baseTemp / 100, 1)
        });
      }
    }
    
    return points;
  };

  const heatPoints = viewMode === 'laptop' ? generateLaptopHeatPoints() : generateGridHeatPoints();

  const getHeatColor = (intensity: number, temperature: number) => {
    if (temperature > 80) return 'from-red-500 to-red-700';
    if (temperature > 65) return 'from-orange-400 to-red-500';
    if (temperature > 50) return 'from-yellow-400 to-orange-500';
    if (temperature > 35) return 'from-green-400 to-yellow-400';
    return 'from-blue-400 to-green-400';
  };

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'cpu': return Cpu;
      case 'gpu': return Zap;
      case 'motherboard': return Thermometer;
      case 'storage': return HardDrive;
      default: return Thermometer;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-orange-200/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg">
              <Map className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Mapa de Calor IoT
              </h2>
              <p className="text-orange-600/70">Visualización térmica en tiempo real</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-xl p-1 shadow-lg border border-orange-200/50">
              <button 
                onClick={() => setViewMode('laptop')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'laptop' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md' 
                    : 'text-orange-600 hover:bg-orange-50'
                }`}
              >
                Vista Laptop
              </button>
              <button 
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md' 
                    : 'text-orange-600 hover:bg-orange-50'
                }`}
              >
                Vista Grid
              </button>
            </div>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all shadow-lg">
              <RefreshCw className="w-4 h-4" />
              <span>Actualizar</span>
            </button>
          </div>
        </div>

        {/* Temperature Scale */}
        <div className="flex items-center space-x-4 mb-4">
          <span className="text-sm font-medium text-gray-700">Escala de Temperatura:</span>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-gradient-to-r from-blue-400 to-green-400"></div>
            <span className="text-xs text-gray-600">Frío</span>
            <div className="w-4 h-4 rounded bg-gradient-to-r from-green-400 to-yellow-400"></div>
            <span className="text-xs text-gray-600">Templado</span>
            <div className="w-4 h-4 rounded bg-gradient-to-r from-yellow-400 to-orange-500"></div>
            <span className="text-xs text-gray-600">Caliente</span>
            <div className="w-4 h-4 rounded bg-gradient-to-r from-orange-400 to-red-500"></div>
            <span className="text-xs text-gray-600">Muy Caliente</span>
            <div className="w-4 h-4 rounded bg-gradient-to-r from-red-500 to-red-700"></div>
            <span className="text-xs text-gray-600">Crítico</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Heat Map Visualization */}
        <div className="xl:col-span-3">
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {viewMode === 'laptop' ? 'Mapa Térmico - Laptop' : 'Mapa Térmico - Grid'}
              </h3>
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-8 min-h-[500px]">
              {viewMode === 'laptop' && (
                <>
                  {/* Laptop Outline */}
                  <div className="absolute inset-4 border-4 border-gray-400 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl">
                    {/* Screen */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-3/4 h-6 bg-gray-700 rounded-t-lg border-2 border-gray-600"></div>
                    
                    {/* Keyboard Area */}
                    <div className="absolute bottom-4 left-4 right-4 h-20 bg-gray-700 rounded-lg opacity-30"></div>
                    
                    {/* Trackpad */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-12 bg-gray-600 rounded-lg opacity-50"></div>
                  </div>
                </>
              )}

              {/* Heat Points */}
              {heatPoints.map((point, index) => {
                const Icon = getSensorIcon(point.sensorType);
                return (
                  <div
                    key={index}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    onClick={() => setSelectedZone(point)}
                  >
                    {/* Heat Glow */}
                    <div 
                      className={`absolute inset-0 rounded-full blur-xl opacity-60 bg-gradient-to-r ${getHeatColor(point.intensity, point.temperature)}`}
                      style={{ 
                        width: `${40 + point.intensity * 60}px`, 
                        height: `${40 + point.intensity * 60}px`,
                        transform: 'translate(-50%, -50%)'
                      }}
                    ></div>
                    
                    {/* Sensor Point */}
                    <div className={`relative w-8 h-8 rounded-full bg-gradient-to-r ${getHeatColor(point.intensity, point.temperature)} shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    
                    {/* Temperature Label */}
                    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {formatTemp(point.temperature)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sensor Details Panel */}
        <div className="space-y-6">
          {/* Current Selection */}
          {selectedZone && (
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Zona Seleccionada</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${getHeatColor(selectedZone.intensity, selectedZone.temperature)} flex items-center justify-center shadow-lg`}>
                    {React.createElement(getSensorIcon(selectedZone.sensorType), { className: "w-5 h-5 text-white" })}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{selectedZone.sensorName}</h4>
                    <p className="text-sm text-gray-500 capitalize">{selectedZone.sensorType}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Temperatura:</span>
                    <span className="text-lg font-bold text-gray-900">{formatTemp(selectedZone.temperature)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Intensidad:</span>
                    <span className="text-sm font-medium text-gray-900">{Math.round(selectedZone.intensity * 100)}%</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Estado:</span>
                    <span className={`text-sm font-medium ${
                      selectedZone.temperature > 80 ? 'text-red-600' :
                      selectedZone.temperature > 65 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {selectedZone.temperature > 80 ? 'Crítico' :
                       selectedZone.temperature > 65 ? 'Advertencia' : 'Normal'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* All Sensors Summary */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Sensores</h3>
            
            <div className="space-y-3">
              {data.map((sensor) => {
                const Icon = getSensorIcon(sensor.sensorType);
                return (
                  <div key={sensor.sensorId} className="flex items-center justify-between p-3 bg-gray-50/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${getHeatColor(sensor.currentTemp / 100, sensor.currentTemp)} flex items-center justify-center shadow-md`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{sensor.sensorName}</p>
                        <p className="text-xs text-gray-500 capitalize">{sensor.sensorType}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">{formatTemp(sensor.currentTemp)}</p>
                      <p className={`text-xs ${
                        sensor.status === 'critical' ? 'text-red-600' :
                        sensor.status === 'warning' ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {sensor.status === 'critical' ? 'Crítico' :
                         sensor.status === 'warning' ? 'Advertencia' : 'Normal'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapPanel;