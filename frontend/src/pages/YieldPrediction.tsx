import { useState, useEffect } from 'react';
import axios from 'axios';
import { AlertTriangle, Droplets, Thermometer, Wind, Target } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export default function YieldPrediction() {
  const [districts, setDistricts] = useState<string[]>([]);
  const [seasons, setSeasons] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    district: 'Anuradhapura',
    season: 'Maha',
    year: 2026,
    seasonal_rainfall_mm: 1200.0,
    mean_temperature_c: 28.0,
    max_daily_rainfall_mm: 85.0,
    rainfall_anomaly_percent: -12.5,
    sown_total: 40000.0,
    rainfall_anomaly_mm: -150.0,
    temperature_anomaly_c: 0.5
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch valid districts and seasons
    axios.get('/api/districts')
      .then(res => {
        setDistricts(res.data.districts);
        setSeasons(res.data.seasons);
      })
      .catch(err => console.error("Failed to load options", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['district', 'season'].includes(name) ? value : parseFloat(value) || 0
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post('/api/predict', formData);
      setResult(res.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Prediction service unavailable. Please check the backend connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColors = (category: string) => {
    if (category.includes('Severe')) return 'text-danger bg-danger/10 border-danger/20';
    if (category.includes('Moderate')) return 'text-warning bg-warning/10 border-warning/20';
    return 'text-success bg-success/10 border-success/20';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Yield Prediction & Risk Assessment</h2>
        <p className="text-gray-500 mt-1">Configure agricultural and climate inputs to generate a forecast.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-4 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Core Parameters</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">District</label>
                  <select name="district" value={formData.district} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Season</label>
                    <select name="season" value={formData.season} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                      {seasons.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Year</label>
                    <input type="number" name="year" value={formData.year} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sown Area (ha)</label>
                  <input type="number" step="100" name="sown_total" value={formData.sown_total} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Climate Conditions</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Rainfall (mm)</label>
                    <input type="number" step="1" name="seasonal_rainfall_mm" value={formData.seasonal_rainfall_mm} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Temp (°C)</label>
                    <input type="number" step="0.1" name="mean_temperature_c" value={formData.mean_temperature_c} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Max Daily Rain (mm)</label>
                  <input type="number" step="1" name="max_daily_rainfall_mm" value={formData.max_daily_rainfall_mm} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 mb-4">Anomalies</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Rain Anomaly (mm)</label>
                    <input type="number" step="1" name="rainfall_anomaly_mm" value={formData.rainfall_anomaly_mm} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Rain Anomaly (%)</label>
                    <input type="number" step="0.1" name="rainfall_anomaly_percent" value={formData.rainfall_anomaly_percent} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Temp Anomaly (°C)</label>
                  <input type="number" step="0.1" name="temperature_anomaly_c" value={formData.temperature_anomaly_c} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white ${loading ? 'bg-primary/70 cursor-not-allowed' : 'bg-primary hover:bg-primary/90'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors`}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing conditions...
                </span>
              ) : "Generate Prediction"}
            </button>
          </form>
        </div>

        {/* Right Column: Result */}
        <div className="lg:col-span-8">
          {error && (
            <div className="bg-danger/10 border-l-4 border-danger p-4 mb-6 rounded-r-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertTriangle className="h-5 w-5 text-danger" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-danger font-medium">{error}</p>
                </div>
              </div>
            </div>
          )}

          {result ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Primary Output */}
              <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Predicted Paddy Yield</h3>
                <div className="text-5xl font-extrabold text-gray-900 tracking-tight">
                  {result.predicted_yield.toLocaleString(undefined, {maximumFractionDigits: 0})} <span className="text-2xl text-gray-500 font-medium">kg/ha</span>
                </div>
                <p className="text-gray-500 mt-4 text-sm">
                  Generated for {result.district} ({result.season} {result.year}) using {result.model_version}.
                </p>
              </div>

              {/* Risk Assessment */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Climate Risk Early Warning</h3>
                      <p className="text-sm text-gray-500 mt-1">Probability distribution of yield shocks</p>
                    </div>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColors(result.risk.predicted_category)}`}>
                      {result.risk.predicted_category}
                    </span>
                  </div>

                  <div className="h-48 w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Normal', value: result.risk.normal_probability, color: '#10B981' },
                            { name: 'Moderate Risk', value: result.risk.moderate_probability, color: '#F59E0B' },
                            { name: 'Severe Risk', value: result.risk.severe_probability, color: '#EF4444' }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {
                            [0, 1, 2].map((_, index) => (
                              <Cell key={`cell-${index}`} fill={['#10B981', '#F59E0B', '#EF4444'][index]} />
                            ))
                          }
                        </Pie>
                        <RechartsTooltip formatter={(value: any) => `${(Number(value) * 100).toFixed(1)}%`} />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Centered label */}
                    <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                      <span className="text-2xl font-bold text-gray-900">{(result.risk.severe_probability * 100).toFixed(1)}%</span>
                      <span className="text-xs text-gray-500 font-medium uppercase">Severe</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-50 text-blue-800 text-xs rounded-lg border border-blue-100 flex items-start">
                    <AlertTriangle className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5 text-blue-600" />
                    <p>These probabilities indicate model-estimated climate risk and should be interpreted with agricultural and irrigation context.</p>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Climate Conditions summary</h3>
                  
                  <div className="space-y-5">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mr-4">
                        <Droplets className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-medium">Rainfall Anomaly</p>
                        <div className="flex items-baseline mt-0.5">
                          <p className="text-xl font-bold text-gray-900">{result.climate.rainfall_anomaly_percent.toFixed(1)}%</p>
                          <span className="ml-2 text-sm text-gray-500">({result.climate.rainfall_anomaly_mm.toFixed(0)} mm)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="p-2 bg-orange-100 rounded-lg text-orange-600 mr-4">
                        <Thermometer className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-medium">Temperature Anomaly</p>
                        <div className="flex items-baseline mt-0.5">
                          <p className="text-xl font-bold text-gray-900">{result.climate.temperature_anomaly_c > 0 ? '+' : ''}{result.climate.temperature_anomaly_c.toFixed(1)}°C</p>
                          <span className="ml-2 text-sm text-gray-500">({result.climate.mean_temperature_c.toFixed(1)}°C avg)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className="p-2 bg-teal-100 rounded-lg text-teal-600 mr-4">
                        <Wind className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 font-medium">Max Daily Rainfall</p>
                        <p className="text-xl font-bold text-gray-900 mt-0.5">{result.climate.max_daily_rainfall_mm.toFixed(0)} mm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white border-2 border-dashed border-gray-200 rounded-xl h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12">
              <div className="bg-gray-50 p-4 rounded-full mb-4">
                <Target className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No Prediction Generated</h3>
              <p className="mt-2 text-gray-500 max-w-sm mx-auto">Fill out the agricultural and climate parameters on the left and click "Generate Prediction" to see yield forecasts and risk analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
