import { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Filter } from 'lucide-react';

export default function Analytics() {
  const [districts, setDistricts] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Kurunegala');
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load districts for filter
    axios.get('/api/districts')
      .then(res => setDistricts(res.data.districts))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/analytics/history?district=${selectedDistrict}`)
      .then(res => {
        setHistoryData(res.data.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [selectedDistrict]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Historical Analytics</h2>
          <p className="text-gray-500 mt-1">Explore 40 years of climate and agricultural trends.</p>
        </div>
        
        <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm flex items-center">
          <Filter className="h-4 w-4 text-gray-400 mr-2 ml-1" />
          <select 
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="border-none bg-transparent focus:ring-0 text-sm font-medium text-gray-700 py-1"
          >
            {districts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>
      
      {loading ? (
        <div className="h-96 bg-white rounded-xl border border-gray-200 shadow-sm flex items-center justify-center">
           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : historyData.length === 0 ? (
        <div className="h-96 bg-white rounded-xl border border-gray-200 shadow-sm flex items-center justify-center text-gray-500">
           No historical data available for {selectedDistrict}.
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Long-term Yield Trend (Maha vs Yala)</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="year_numeric" stroke="#9ca3af" tick={{fontSize: 12}} />
                  <YAxis stroke="#9ca3af" tick={{fontSize: 12}} label={{ value: 'Yield (kg/ha)', angle: -90, position: 'insideLeft', style: {textAnchor: 'middle', fill: '#6b7280', fontSize: 12} }} />
                  <RechartsTooltip 
                    contentStyle={{borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Legend wrapperStyle={{paddingTop: '20px'}} />
                  <Line type="monotone" dataKey="yield_total" name="Paddy Yield" stroke="#166534" strokeWidth={2} dot={{r: 3, fill: '#166534'}} activeDot={{r: 5}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-4 text-sm text-gray-500 text-center">Data represents recorded historical paddy yield for {selectedDistrict} district.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Seasonal Rainfall Trends</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={historyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="year_numeric" stroke="#9ca3af" tick={{fontSize: 12}} />
                    <YAxis stroke="#9ca3af" tick={{fontSize: 12}} />
                    <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px'}} />
                    <Bar dataKey="seasonal_rainfall_mm" name="Rainfall (mm)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Mean Temperature Trends</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="year_numeric" stroke="#9ca3af" tick={{fontSize: 12}} />
                    <YAxis domain={['auto', 'auto']} stroke="#9ca3af" tick={{fontSize: 12}} />
                    <RechartsTooltip contentStyle={{borderRadius: '8px'}} />
                    <Line type="monotone" dataKey="mean_temperature_c" name="Temp (°C)" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
