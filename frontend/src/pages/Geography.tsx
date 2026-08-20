import { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers } from 'lucide-react';

export default function Geography() {
  const [geoData, setGeoData] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [layerMode, setLayerMode] = useState<'yield' | 'rainfall'>('yield');

  useEffect(() => {
    axios.get('/api/geography/districts')
      .then(res => {
        setGeoData(res.data.geojson);
        setStats(res.data.historical_stats);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const getColor = (d: string) => {
    // If stats is missing, use default color
    if (!stats || !stats[d]) return '#e5e7eb'; // gray-200
    
    if (layerMode === 'yield') {
      const yieldVal = stats[d].avg_yield;
      // Simple color ramp based on yield limits (approx 1500 to 6000)
      return yieldVal > 5000 ? '#14532d' : // green-900
             yieldVal > 4000 ? '#166534' : // green-800
             yieldVal > 3000 ? '#22c55e' : // green-500
             yieldVal > 2000 ? '#86efac' : // green-300
                               '#dcfce7';  // green-100
    } else {
      const rainVal = stats[d].avg_rainfall;
      // Simple color ramp based on rain limits (approx 500 to 3000)
      return rainVal > 2000 ? '#1e3a8a' : // blue-900
             rainVal > 1500 ? '#1d4ed8' : // blue-700
             rainVal > 1000 ? '#3b82f6' : // blue-500
             rainVal > 500  ? '#93c5fd' : // blue-300
                              '#dbeafe';  // blue-100
    }
  };

  const getDistrictKey = (feature: any) => {
    if (!stats) return null;
    const rawNames = [
      feature.properties?.['alt-name'], 
      feature.properties?.['woe-name'], 
      feature.properties?.name,
      feature.properties?.shapeName
    ].filter(Boolean).join('|').toLowerCase();

    for (const key of Object.keys(stats)) {
      if (rawNames.includes(key.toLowerCase())) {
        return key;
      }
    }
    return null;
  };

  const style = (feature: any) => {
    const districtKey = getDistrictKey(feature) || "";
    
    return {
      fillColor: getColor(districtKey),
      weight: 1,
      opacity: 1,
      color: 'white',
      fillOpacity: 0.7
    };
  };

  const onEachFeature = (feature: any, layer: any) => {
    const districtKey = getDistrictKey(feature);
    const displayTitle = districtKey || feature.properties?.shapeName || feature.properties?.name || "Unknown District";
    const districtStats = districtKey ? stats[districtKey] : null;
    
    if (districtStats) {
      const tooltipContent = `
        <div style="font-family: Inter, sans-serif; min-width: 150px;">
          <h4 style="font-weight: bold; margin-bottom: 4px; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px;">${displayTitle}</h4>
          <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
            <span style="color: #6b7280; font-size: 12px;">Avg Yield:</span>
            <span style="font-weight: 600; font-size: 12px;">${Math.round(districtStats.avg_yield)} kg/ha</span>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: #6b7280; font-size: 12px;">Avg Rain:</span>
            <span style="font-weight: 600; font-size: 12px;">${Math.round(districtStats.avg_rainfall)} mm</span>
          </div>
        </div>
      `;
      layer.bindTooltip(tooltipContent, { sticky: true });
    } else {
      layer.bindTooltip(displayTitle, { sticky: true });
    }
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Geographical Analysis</h2>
          <p className="text-gray-500 mt-1">Interactive Sri Lanka district risk and yield map.</p>
        </div>
        
        <div className="bg-white rounded-lg p-1 border border-gray-200 shadow-sm flex items-center">
          <Layers className="h-4 w-4 text-gray-400 mx-2" />
          <button 
            onClick={() => setLayerMode('yield')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${layerMode === 'yield' ? 'bg-primary text-white shadow' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Yield
          </button>
          <button 
            onClick={() => setLayerMode('rainfall')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${layerMode === 'rainfall' ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Rainfall
          </button>
        </div>
      </div>
      
      <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden relative">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
             <p className="text-gray-500">Loading geospatial data...</p>
          </div>
        ) : geoData && geoData.features ? (
          <MapContainer 
            center={[7.8731, 80.7718]} 
            zoom={7} 
            style={{ height: '100%', width: '100%', zIndex: 0 }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            <GeoJSON 
              data={geoData} 
              style={style}
              onEachFeature={onEachFeature}
            />
          </MapContainer>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <p className="text-danger font-medium">Failed to load GeoJSON boundaries.</p>
          </div>
        )}
      </div>
    </div>
  );
}
