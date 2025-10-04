import React from 'react';
import { AlertTriangle, CheckCircle, Clock, Bell } from 'lucide-react';
import { SensorData, DashboardConfig } from '../types';

interface AlertsPanelProps {
  data: SensorData[];
  config: DashboardConfig;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ data, config }) => {
  if (!config.showAlerts) {
    return (
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-orange-200/50 p-6">
        <div className="text-center text-gray-500">
          <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Alertas deshabilitadas</p>
        </div>
      </div>
    );
  }

  const criticalSensors = data.filter(s => s.status === 'critical');
  const warningSensors = data.filter(s => s.status === 'warning');
  const normalSensors = data.filter(s => s.status === 'normal');

  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  };

  const getRecommendation = (sensor: SensorData) => {
    if (sensor.status === 'critical') {
      return 'Considere apagar el sistema y verificar la ventilación';
    }
    if (sensor.status === 'warning') {
      return 'Monitoree de cerca y verifique los ventiladores';
    }
    return 'Funcionamiento dentro de parámetros normales';
  };

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-orange-200/50 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Centro de Alertas</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Sensores Críticos</span>
            <span className={`text-sm font-semibold ${criticalSensors.length > 0 ? 'text-red-600' : 'text-gray-400'}`}>
              {criticalSensors.length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Advertencias</span>
            <span className={`text-sm font-semibold ${warningSensors.length > 0 ? 'text-yellow-600' : 'text-gray-400'}`}>
              {warningSensors.length}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Normales</span>
            <span className="text-sm font-semibold text-green-600">{normalSensors.length}</span>
          </div>
        </div>
      </div>

      {/* Active Alerts */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-orange-200/50">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Alertas Activas</h3>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {[...criticalSensors, ...warningSensors].map((sensor) => (
            <div key={sensor.sensorId} className="p-4 border-b border-gray-100 last:border-b-0">
              <div className="flex items-start space-x-3">
                <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                  sensor.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'
                }`} />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-gray-900">{sensor.sensorName}</h4>
                    <span className="text-sm font-bold text-gray-900">
                      {formatTemp(sensor.currentTemp)}
                    </span>
                  </div>
                  
                  <p className="text-xs text-gray-600 mt-1">
                    {getRecommendation(sensor)}
                  </p>
                  
                  <div className="flex items-center space-x-2 mt-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>Hace 2 minutos</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {criticalSensors.length === 0 && warningSensors.length === 0 && (
            <div className="p-8 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-green-600 font-semibold">Sistema Saludable</p>
              <p className="text-sm text-gray-500 mt-1">Todos los sensores funcionan normalmente</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-orange-200/50 p-6">
        <h3 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4">Acciones Rápidas</h3>
        
        <div className="space-y-3">
          <button className="w-full px-4 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl">
            Generar Reporte
          </button>
          <button className="w-full px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-medium rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-xl">
            Exportar Histórico
          </button>
          <button className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-medium rounded-xl hover:from-red-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl">
            Apagado de Emergencia
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertsPanel;