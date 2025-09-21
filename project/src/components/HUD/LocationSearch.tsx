import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useMap } from '../../context/MapContext';
import { searchLocation } from '../../utils/geocoding';

const LocationSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { map } = useMap();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !map || isLoading) return;

    setIsLoading(true);
    try {
      const location = await searchLocation(query);
      if (location) {
        // Smooth flyTo animation
        map.flyTo({
          center: [location.longitude, location.latitude],
          zoom: 12,
          duration: 2000,
          essential: true,
          curve: 1.42,
          easing: (t) => t * (2 - t) // ease-out
        });
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} className="glass-panel p-3 w-80">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 flex-1">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search location..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent text-white placeholder-gray-400 outline-none flex-1 text-sm"
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="p-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 transition-colors duration-200 disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          ) : (
            <MapPin className="w-4 h-4 text-cyan-400" />
          )}
        </button>
      </div>
    </form>
  );
};

export default LocationSearch;