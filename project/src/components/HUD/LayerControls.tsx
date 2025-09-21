import React from 'react';
import { Wind, Thermometer, Users, Eye, EyeOff } from 'lucide-react';
import { useUI } from '../../context/UIContext';
import { useMap } from '../../context/MapContext';

const LayerControls: React.FC = () => {
  const { activeLayers, toggleLayer } = useUI();
  const { map } = useMap();

  const layers = [
    {
      id: 'wind',
      name: 'Wind Patterns',
      icon: Wind,
      color: 'text-blue-400',
      description: 'Live wind flow visualization'
    },
    {
      id: 'heatwave',
      name: 'Heat Index',
      icon: Thermometer,
      color: 'text-red-400',
      description: 'Temperature anomalies'
    },
    {
      id: 'community',
      name: 'Community Reports',
      icon: Users,
      color: 'text-green-400',
      description: 'User-submitted incidents'
    }
  ];

  const handleToggle = (layerId: string) => {
    toggleLayer(layerId);
    
    if (map) {
      const visibility = activeLayers.includes(layerId) ? 'none' : 'visible';
      try {
        map.setLayoutProperty(`${layerId}-layer`, 'visibility', visibility);
      } catch (error) {
        console.warn(`Layer ${layerId}-layer not found`);
      }
    }
  };

  return (
    <div className="glass-panel p-4 w-80">
      <h3 className="text-white font-semibold mb-3 text-sm">Data Layers</h3>
      <div className="space-y-3">
        {layers.map((layer) => {
          const Icon = layer.icon;
          const isActive = activeLayers.includes(layer.id);
          
          return (
            <div
              key={layer.id}
              className="flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${layer.color}`} />
                <div>
                  <p className="text-white text-sm font-medium">{layer.name}</p>
                  <p className="text-xs text-gray-400">{layer.description}</p>
                </div>
              </div>
              
              <button
                onClick={() => handleToggle(layer.id)}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-400'
                    : 'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30'
                }`}
              >
                {isActive ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LayerControls;