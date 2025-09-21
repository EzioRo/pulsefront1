import React from 'react';
import LocationSearch from './HUD/LocationSearch';
import LayerControls from './HUD/LayerControls';
import InfoPanel from './HUD/InfoPanel';
import NavigationControls from './HUD/NavigationControls';
import { useUI } from '../context/UIContext';

const HUD: React.FC = () => {
  const { isInfoPanelOpen } = useUI();

  return (
    <>
      {/* Main HUD Container */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Top HUD Bar */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-auto">
          <div className="flex flex-col space-y-4">
            {/* PulseNet Logo/Title */}
            <div className="glass-panel px-6 py-3">
              <h1 className="text-2xl font-bold text-white tracking-wide">
                Pulse<span className="text-cyan-400">Net</span>
              </h1>
              <p className="text-xs text-gray-300 mt-1">Global Disaster Intelligence</p>
            </div>
            
            {/* Location Search */}
            <LocationSearch />
          </div>

          {/* Layer Controls */}
          <LayerControls />
        </div>

        {/* Navigation Controls */}
        <NavigationControls />

        {/* Bottom Status Bar */}
        <div className="absolute bottom-6 left-6 pointer-events-auto">
          <div className="glass-panel px-4 py-2">
            <p className="text-xs text-gray-300">
              Live Data • Last Updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      {isInfoPanelOpen && <InfoPanel />}
    </>
  );
};

export default HUD;