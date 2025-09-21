import React, { useRef, useEffect } from 'react';
import maplibregl from 'maplibre-gl';
import { useMap } from '../context/MapContext';
import { initializeMapLayers } from '../utils/mapLayers';
import { animateParticles } from '../utils/particleAnimation';

const MapContainer: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const { setMap, map } = useMap();

  useEffect(() => {
    if (!mapContainer.current || map) return;

    const mapInstance = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          'stadia-dark': {
            type: 'raster',
            tiles: [
              'https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}.png'
            ],
            tileSize: 256,
            attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors'
          }
        },
        layers: [
          {
            id: 'background',
            type: 'background',
            paint: {
              'background-color': '#0f172a'
            }
          },
          {
            id: 'stadia-dark-layer',
            type: 'raster',
            source: 'stadia-dark',
            paint: {
              'raster-opacity': 0.8
            }
          }
        ]
      },
      center: [77.5946, 12.9716], // Bengaluru coordinates
      zoom: 2,
      pitch: 0,
      bearing: 0,
      antialias: true,
      maxZoom: 18,
      minZoom: 1
    });

    mapInstance.on('load', () => {
      // Initialize custom data layers
      initializeMapLayers(mapInstance);
      
      // Start particle animation for wind layers
      animateParticles(mapInstance);
      
      setMap(mapInstance);
    });

    // Disable map rotation for better UX
    mapInstance.dragRotate.disable();
    mapInstance.touchZoomRotate.disableRotation();

    return () => {
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [setMap, map]);

  return (
    <div 
      ref={mapContainer} 
      className="absolute inset-0 w-full h-full"
      style={{ 
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      }}
    />
  );
};

export default MapContainer;