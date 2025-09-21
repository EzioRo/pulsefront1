interface GeocodeResult {
  latitude: number;
  longitude: number;
  name: string;
}

export const searchLocation = async (query: string): Promise<GeocodeResult | null> => {
  try {
    // For demo purposes, we'll use a simple mock geocoder
    // In production, you would use Mapbox Geocoding API
    const mockResults: { [key: string]: GeocodeResult } = {
      'bengaluru': { latitude: 12.9716, longitude: 77.5946, name: 'Bengaluru, India' },
      'mumbai': { latitude: 19.0760, longitude: 72.8777, name: 'Mumbai, India' },
      'delhi': { latitude: 28.7041, longitude: 77.1025, name: 'Delhi, India' },
      'chennai': { latitude: 13.0827, longitude: 80.2707, name: 'Chennai, India' },
      'kolkata': { latitude: 22.5726, longitude: 88.3639, name: 'Kolkata, India' },
      'hyderabad': { latitude: 17.3850, longitude: 78.4867, name: 'Hyderabad, India' },
      'tokyo': { latitude: 35.6762, longitude: 139.6503, name: 'Tokyo, Japan' },
      'new york': { latitude: 40.7128, longitude: -74.0060, name: 'New York, USA' },
      'london': { latitude: 51.5074, longitude: -0.1278, name: 'London, UK' },
      'paris': { latitude: 48.8566, longitude: 2.3522, name: 'Paris, France' }
    };

    const normalizedQuery = query.toLowerCase().trim();
    
    // Check for exact matches first
    if (mockResults[normalizedQuery]) {
      return mockResults[normalizedQuery];
    }
    
    // Check for partial matches
    for (const [key, result] of Object.entries(mockResults)) {
      if (key.includes(normalizedQuery) || normalizedQuery.includes(key)) {
        return result;
      }
    }
    
    // If no match found, return null
    return null;
    
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
};