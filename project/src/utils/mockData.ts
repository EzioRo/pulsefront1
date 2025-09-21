export const generateMockData = () => {
  // Generate mock wind data
  const windData = {
    type: 'FeatureCollection' as const,
    features: Array.from({ length: 50 }, (_, i) => ({
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: [
          -180 + Math.random() * 360,
          -60 + Math.random() * 120
        ]
      },
      properties: {
        speed: Math.random() * 50,
        direction: Math.random() * 360,
        id: `wind-${i}`
      }
    }))
  };

  // Generate mock heatwave data
  const heatData = {
    type: 'FeatureCollection' as const,
    features: Array.from({ length: 100 }, (_, i) => ({
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: [
          -180 + Math.random() * 360,
          -60 + Math.random() * 120
        ]
      },
      properties: {
        intensity: Math.random() * 6,
        temperature: 25 + Math.random() * 20,
        id: `heat-${i}`
      }
    }))
  };

  // Generate mock community data
  const communityData = {
    type: 'FeatureCollection' as const,
    features: Array.from({ length: 30 }, (_, i) => {
      const severities = ['low', 'medium', 'high'];
      const locations = [
        'Mumbai, India',
        'Jakarta, Indonesia', 
        'Manila, Philippines',
        'Bangkok, Thailand',
        'Ho Chi Minh City, Vietnam',
        'Dhaka, Bangladesh'
      ];
      
      return {
        type: 'Feature' as const,
        geometry: {
          type: 'Point' as const,
          coordinates: [
            60 + Math.random() * 80, // Asia-Pacific focus
            -10 + Math.random() * 50
          ]
        },
        properties: {
          severity: severities[Math.floor(Math.random() * severities.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          description: 'Community-reported incident requiring attention.',
          timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
          id: `community-${i}`
        }
      };
    })
  };

  return { windData, heatData, communityData };
};