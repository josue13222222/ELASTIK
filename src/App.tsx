import React, { useState, useEffect } from 'react';
import { Thermometer, Laptop, AlertTriangle, TrendingUp, Settings, Calendar, Download, History, Map } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import HistoryPanel from './components/HistoryPanel';
import HeatMapPanel from './components/HeatMapPanel';
import { SensorData, ChartType, TimeRange, DashboardConfig } from './types';
import { generateSensorData } from './utils/dataGenerator';

function App() {
  const [sensorData, setSensorData] = useState<SensorData[]>([]);
  const [config, setConfig] = useState<DashboardConfig>({
    timeRange: 'day',
    chartType: 'line',
    selectedSensors: ['cpu', 'gpu', 'motherboard'],
    refreshInterval: 5000,
    temperatureUnit: 'celsius',
    showAlerts: true
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<'dashboard' | 'history' | 'heatmap'>('dashboard');

  useEffect(() => {
    // Generate initial data
    const initialData = generateSensorData(config.timeRange);
    setSensorData(initialData);

    // Set up real-time updates
    const interval = setInterval(() => {
      const newData = generateSensorData(config.timeRange);
      setSensorData(newData);
    }, config.refreshInterval);

    return () => clearInterval(interval);
  }, [config.timeRange, config.refreshInterval]);

  const handleConfigChange = (newConfig: Partial<DashboardConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-indigo-200/50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg">
                <Thermometer className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Heat Monitor Pro IoT
                </h1>
                <p className="text-sm text-indigo-600/70">Sistema de Monitoreo de Temperatura para Laptops</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* View Toggle Buttons */}
              <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-xl p-1 shadow-lg border border-indigo-200/50">
                <button 
                  onClick={() => setActiveView('dashboard')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'dashboard' 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md' 
                      : 'text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  <Thermometer className="w-4 h-4" />
                  <span>Dashboard</span>
                </button>
                <button 
                  onClick={() => setActiveView('history')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'history' 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md' 
                      : 'text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  <History className="w-4 h-4" />
                  <span>Historial</span>
                </button>
                <button 
                  onClick={() => setActiveView('heatmap')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeView === 'heatmap' 
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md' 
                      : 'text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  <Map className="w-4 h-4" />
                  <span>Mapa de Calor</span>
                </button>
              </div>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-xl">
                <Download className="w-4 h-4" />
                <span>Exportar</span>
              </button>
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-white/60 backdrop-blur-sm text-indigo-700 rounded-xl hover:bg-white/80 transition-all shadow-lg border border-indigo-200/50"
              >
                <Settings className="w-4 h-4" />
                <span>Configuración</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Main Dashboard */}
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'mr-80' : ''}`}>
          {activeView === 'dashboard' && (
            <Dashboard 
              data={sensorData} 
              config={config}
              onConfigChange={handleConfigChange}
            />
          )}
          {activeView === 'history' && (
            <HistoryPanel 
              data={sensorData} 
              config={config}
              onConfigChange={handleConfigChange}
            />
          )}
          {activeView === 'heatmap' && (
            <HeatMapPanel 
              data={sensorData} 
              config={config}
            />
          )}
        </main>

        {/* Sidebar */}
        <Sidebar 
          isOpen={sidebarOpen}
          config={config}
          onConfigChange={handleConfigChange}
          onClose={() => setSidebarOpen(false)}
        />
      </div>
    </div>
  );
}

export default App;