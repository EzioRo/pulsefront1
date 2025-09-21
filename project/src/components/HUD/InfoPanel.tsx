import React from 'react';
import { X, AlertTriangle, MapPin, Clock } from 'lucide-react';
import { useUI } from '../../context/UIContext';

const InfoPanel: React.FC = () => {
  const { selectedFeature, closeInfoPanel } = useUI();

  if (!selectedFeature) return null;

  return (
    <div className="absolute top-1/2 right-6 transform -translate-y-1/2 z-20 pointer-events-auto">
      <div className="glass-panel p-6 w-96 max-h-96 overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h3 className="text-white font-semibold">Incident Details</h3>
          </div>
          <button
            onClick={closeInfoPanel}
            className="p-1 rounded-lg hover:bg-gray-500/20 transition-colors"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-gray-300">
              {selectedFeature.location || 'Unknown Location'}
            </span>
          </div>

          <div className="flex items-center space-x-2 text-sm">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-300">
              {selectedFeature.timestamp || 'Recently reported'}
            </span>
          </div>

          <div>
            <h4 className="text-white font-medium mb-2">Description</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {selectedFeature.description || 'No additional information available.'}
            </p>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center justify-between text-xs text-gray-400">
              <span>Severity</span>
              <span className={`px-2 py-1 rounded-full ${
                selectedFeature.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                selectedFeature.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-green-500/20 text-green-400'
              }`}>
                {selectedFeature.severity || 'Low'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;