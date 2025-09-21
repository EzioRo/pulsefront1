import maplibregl from 'maplibre-gl';
import { generateMockData } from './mockData';

export const initializeMapLayers = (map: maplibregl.Map) => {
  const { windData, heatData, communityData } = generateMockData();

  // Add wind particle layer
  map.addSource('wind-source', {
    type: 'geojson',
    data: windData
  });

  map.addLayer({
    id: 'wind-layer',
    type: 'circle',
    source: 'wind-source',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        1, 2,
        10, 8
      ],
      'circle-color': '#3b82f6',
      'circle-opacity': 0.7,
      'circle-stroke-width': 1,
      'circle-stroke-color': '#60a5fa'
    }
  });

  // Add heatwave layer
  map.addSource('heat-source', {
    type: 'geojson',
    data: heatData
  });

  map.addLayer({
    id: 'heatwave-layer',
    type: 'heatmap',
    source: 'heat-source',
    paint: {
      'heatmap-weight': [
        'interpolate',
        ['linear'],
        ['get', 'intensity'],
        0, 0,
        6, 1
      ],
      'heatmap-intensity': [
        'interpolate',
        ['linear'],
        ['zoom'],
        0, 1,
        9, 3
      ],
      'heatmap-color': [
        'interpolate',
        ['linear'],
        ['heatmap-density'],
        0, 'rgba(33,102,172,0)',
        0.2, 'rgb(103,169,207)',
        0.4, 'rgb(209,229,240)',
        0.6, 'rgb(253,219,199)',
        0.8, 'rgb(239,138,98)',
        1, 'rgb(178,24,43)'
      ],
      'heatmap-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        0, 20,
        9, 40
      ]
    }
  });

  // Add community reports layer
  map.addSource('community-source', {
    type: 'geojson',
    data: communityData
  });

  map.addLayer({
    id: 'community-layer',
    type: 'circle',
    source: 'community-source',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        1, 4,
        10, 12
      ],
      'circle-color': [
        'match',
        ['get', 'severity'],
        'high', '#ef4444',
        'medium', '#f59e0b',
        'low', '#10b981',
        '#6b7280'
      ],
      'circle-opacity': 0.8,
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff'
    }
  });

  // Add glow effect for community reports
  map.addLayer({
    id: 'community-glow',
    type: 'circle',
    source: 'community-source',
    paint: {
      'circle-radius': [
        'interpolate',
        ['linear'],
        ['zoom'],
        1, 8,
        10, 20
      ],
      'circle-color': [
        'match',
        ['get', 'severity'],
        'high', '#ef4444',
        'medium', '#f59e0b',
        'low', '#10b981',
        '#6b7280'
      ],
      'circle-opacity': 0.2,
      'circle-blur': 1
    }
  }, 'community-layer');
};