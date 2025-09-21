import maplibregl from 'maplibre-gl';

export const animateParticles = (map: maplibregl.Map) => {
  // Defensive check to ensure map is defined
  if (!map) {
    console.error('Map object is undefined in animateParticles');
    return () => {}; // Return empty cleanup function
  }

  let animationId: number;
  
  const animate = () => {
    // Get wind source data
    const windSource = map.getSource('wind-source') as maplibregl.GeoJSONSource;
    
    if (windSource) {
      const data = windSource._data as any;
      
      if (data && data.features) {
        // Update particle positions based on wind direction
        data.features.forEach((feature: any) => {
          const speed = feature.properties.speed / 1000; // Slow down for visibility
          const direction = feature.properties.direction;
          
          // Convert direction to radians
          const radians = (direction * Math.PI) / 180;
          
          // Update coordinates
          const currentLng = feature.geometry.coordinates[0];
          const currentLat = feature.geometry.coordinates[1];
          
          feature.geometry.coordinates[0] += Math.cos(radians) * speed;
          feature.geometry.coordinates[1] += Math.sin(radians) * speed;
          
          // Reset particles that go off-screen
          if (Math.abs(feature.geometry.coordinates[0]) > 180 || 
              Math.abs(feature.geometry.coordinates[1]) > 85) {
            feature.geometry.coordinates[0] = -180 + Math.random() * 360;
            feature.geometry.coordinates[1] = -60 + Math.random() * 120;
          }
        });
        
        // Update the source
        windSource.setData(data);
      }
    }
    
    animationId = requestAnimationFrame(animate);
  };
  
  // Start animation
  animate();
  
  // Return cleanup function
  return () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
    }
  };
};