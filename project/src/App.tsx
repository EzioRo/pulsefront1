import React from 'react';
import MapContainer from './components/MapContainer';
import HUD from './components/HUD';
import ScrollytellingOverlay from './components/ScrollytellingOverlay';
import { MapProvider } from './context/MapContext';
import { UIProvider } from './context/UIContext';

function App() {
  return (
    <MapProvider>
      <UIProvider>
        <div className="relative w-full h-screen overflow-hidden bg-slate-900">
          <MapContainer />
          <HUD />
          <ScrollytellingOverlay />
        </div>
      </UIProvider>
    </MapProvider>
  );
}

export default App;