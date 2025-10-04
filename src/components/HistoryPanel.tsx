import React, { useState } from 'react';
import { Calendar, Clock, Search, Filter, Download, Trash2, Eye } from 'lucide-react';
import { SensorData, DashboardConfig } from '../types';

interface HistoryPanelProps {
  data: SensorData[];
  config: DashboardConfig;
  onConfigChange: (config: Partial<DashboardConfig>) => void;
}

interface HistoryRecord {
  id: string;
  date: Date;
  duration: number;
  sensors: SensorData[];
  maxTemp: number;
  avgTemp: number;
  alerts: number;
  status: 'completed' | 'interrupted' | 'critical';
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ data, config, onConfigChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'interrupted' | 'critical'>('all');
  const [selectedRecord, setSelectedRecord] = useState<HistoryRecord | null>(null);

  // Generate mock history records
  const generateHistoryRecords = (): HistoryRecord[] => {
    const records: HistoryRecord[] = [];
    const now = new Date();
    
    for (let i = 0; i < 15; i++) {
      const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000) - Math.random() * 12 * 60 * 60 * 1000);
      const duration = Math.floor(Math.random() * 480) + 60; // 1-8 hours
      const maxTemp = 45 + Math.random() * 40;
      const avgTemp = 35 + Math.random() * 25;
      const alerts = Math.floor(Math.random() * 5);
      
      let status: 'completed' | 'interrupted' | 'critical' = 'completed';
      if (maxTemp > 85) status = 'critical';
      else if (Math.random() < 0.2) status = 'interrupted';
      
      records.push({
        id: `record-${i}`,
        date,
        duration,
        sensors: data,
        maxTemp,
        avgTemp,
        alerts,
        status
      });
    }
    
    return records.sort((a, b) => b.date.getTime() - a.date.getTime());
  };

  const historyRecords = generateHistoryRecords();

  const filteredRecords = historyRecords.filter(record => {
    const matchesSearch = record.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.date.toLocaleDateString().includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || record.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const formatTemp = (temp: number) => {
    if (config.temperatureUnit === 'fahrenheit') {
      return `${Math.round((temp * 9/5) + 32)}°F`;
    }
    return `${Math.round(temp)}°C`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'interrupted': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'critical': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completado';
      case 'interrupted': return 'Interrumpido';
      case 'critical': return 'Crítico';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-emerald-200/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Historial de Monitoreo
              </h2>
              <p className="text-emerald-600/70">Registro completo de sesiones de monitoreo</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg">
              <Download className="w-4 h-4" />
              <span>Exportar Todo</span>
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por ID o fecha..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/60 backdrop-blur-sm border border-emerald-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-300"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 bg-white/60 backdrop-blur-sm border border-emerald-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              <option value="all">Todos</option>
              <option value="completed">Completados</option>
              <option value="interrupted">Interrumpidos</option>
              <option value="critical">Críticos</option>
            </select>
          </div>
        </div>
      </div>

      {/* History Records */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRecords.map((record) => (
          <div key={record.id} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg shadow-lg">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{record.id}</h3>
                  <p className="text-sm text-gray-500">{record.date.toLocaleDateString()}</p>
                </div>
              </div>
              
              <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(record.status)}`}>
                {getStatusText(record.status)}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Duración:</span>
                <span className="text-sm font-medium text-gray-900">{formatDuration(record.duration)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Temp. Máxima:</span>
                <span className={`text-sm font-bold ${record.maxTemp > 80 ? 'text-red-600' : record.maxTemp > 65 ? 'text-yellow-600' : 'text-green-600'}`}>
                  {formatTemp(record.maxTemp)}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Temp. Promedio:</span>
                <span className="text-sm font-medium text-gray-900">{formatTemp(record.avgTemp)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Alertas:</span>
                <span className={`text-sm font-medium ${record.alerts > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {record.alerts}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-gray-200/50">
              <button 
                onClick={() => setSelectedRecord(record)}
                className="flex-1 flex items-center justify-center space-x-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all shadow-md"
              >
                <Eye className="w-4 h-4" />
                <span>Ver Detalles</span>
              </button>
              
              <button className="flex items-center justify-center p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron registros</h3>
          <p className="text-gray-500">Intenta ajustar los filtros de búsqueda</p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">Detalles del Registro: {selectedRecord.id}</h3>
                <button 
                  onClick={() => setSelectedRecord(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Información General</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fecha:</span>
                      <span className="font-medium">{selectedRecord.date.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duración:</span>
                      <span className="font-medium">{formatDuration(selectedRecord.duration)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estado:</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(selectedRecord.status)}`}>
                        {getStatusText(selectedRecord.status)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Estadísticas</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Temp. Máxima:</span>
                      <span className="font-bold text-red-600">{formatTemp(selectedRecord.maxTemp)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Temp. Promedio:</span>
                      <span className="font-medium">{formatTemp(selectedRecord.avgTemp)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Alertas:</span>
                      <span className="font-medium text-orange-600">{selectedRecord.alerts}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPanel;