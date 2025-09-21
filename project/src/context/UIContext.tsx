import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SelectedFeature {
  id: string;
  location?: string;
  description?: string;
  severity?: 'low' | 'medium' | 'high';
  timestamp?: string;
  type: string;
}

interface UIContextType {
  activeLayers: string[];
  toggleLayer: (layerId: string) => void;
  isInfoPanelOpen: boolean;
  selectedFeature: SelectedFeature | null;
  openInfoPanel: (feature: SelectedFeature) => void;
  closeInfoPanel: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeLayers, setActiveLayers] = useState<string[]>(['wind', 'heatwave', 'community']);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<SelectedFeature | null>(null);

  const toggleLayer = (layerId: string) => {
    setActiveLayers(prev => 
      prev.includes(layerId) 
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  const openInfoPanel = (feature: SelectedFeature) => {
    setSelectedFeature(feature);
    setIsInfoPanelOpen(true);
  };

  const closeInfoPanel = () => {
    setIsInfoPanelOpen(false);
    setSelectedFeature(null);
  };

  return (
    <UIContext.Provider value={{
      activeLayers,
      toggleLayer,
      isInfoPanelOpen,
      selectedFeature,
      openInfoPanel,
      closeInfoPanel
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};