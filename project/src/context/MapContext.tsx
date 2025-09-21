import React, { createContext, useContext, useState, ReactNode } from 'react';
import maplibregl from 'maplibre-gl';

interface MapContextType {
  map: maplibregl.Map | null;
  setMap: (map: maplibregl.Map) => void;
}

const MapContext = createContext<MapContextType | undefined>(undefined);

export const MapProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [map, setMap] = useState<maplibregl.Map | null>(null);

  return (
    <MapContext.Provider value={{ map, setMap }}>
      {children}
    </MapContext.Provider>
  );
};

export const useMap = () => {
  const context = useContext(MapContext);
  if (context === undefined) {
    throw new Error('useMap must be used within a MapProvider');
  }
  return context;
};