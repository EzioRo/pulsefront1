import React from 'react';
import { Plus, Minus, RotateCcw, Locate } from 'lucide-react';
import { useMap } from '../../context/MapContext';

const NavigationControls: React.FC = () => {
  const { map } = useMap();

  const handleZoomIn = () => {
    if (map) {
      map.zoomIn({ duration: 300 });
    }
  };

  const handleZoomOut = () => {
    if (map) {
      map.zoomOut({ duration: 300 });
    }
  };

  const handleReset = () => {
    if (map) {
      map.flyTo({
        center: [77.5946, 12.9716],
        zoom: 2,
        bearing: 0,
        pitch: 0,
        duration: 1500
      });
    }
  };

  const handleLocate = () => {
    if (navigator.geolocation && map) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          map.flyTo({
            center: [position.coords.longitude, position.coords.latitude],
            zoom: 12,
            duration: 2000
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
        }
      );
    }
  };

  return (
    <div className="absolute bottom-6 right-6 pointer-events-auto">
      <div className="glass-panel p-2 flex flex-col space-y-1">
        <button
          onClick={handleZoomIn}
          className="p-3 rounded-lg hover:bg-white/10 transition-colors duration-200 group"
        >
          <Plus className="w-5 h-5 text-gray-300 group-hover:text-white" />
        </button>
        
        <button
          onClick={handleZoomOut}
          className="p-3 rounded-lg hover:bg-white/10 transition-colors duration-200 group"
        >
          <Minus className="w-5 h-5 text-gray-300 group-hover:text-white" />
        </button>

        <div className="w-full h-px bg-gray-600 my-1" />
        
        <button
          onClick={handleReset}
          className="p-3 rounded-lg hover:bg-white/10 transition-colors duration-200 group"
        >
          <RotateCcw className="w-5 h-5 text-gray-300 group-hover:text-white" />
        </button>
        
        <button
          onClick={handleLocate}
          className="p-3 rounded-lg hover:bg-white/10 transition-colors duration-200 group"
        >
          <Locate className="w-5 h-5 text-gray-300 group-hover:text-white" />
        </button>
      </div>
    </div>
  );
};

export default NavigationControls;