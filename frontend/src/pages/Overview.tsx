import { useState, useEffect } from 'react';
import axios from 'axios';
import { Target, AlertTriangle, Droplets, Thermometer, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Overview() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/analytics/summary')
      .then(res => {
        const data = res.data.data;
        if (data && data.length > 0) {
          // Calculate overall averages
          const avgYield = data.reduce((acc: number, val: any) => acc + (val.avg_yield || 0), 0) / data.length;
          const avgRainfall = data.reduce((acc: number, val: any) => acc + (val.avg_rainfall || 0), 0) / data.length;
          const avgTemp = data.reduce((acc: number, val: any) => acc + (val.avg_temp || 0), 0) / data.length;
          setStats({ avgYield, avgRainfall, avgTemp });
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="relative w-full h-56 sm:h-72 rounded-2xl overflow-hidden mb-8 shadow-md group">
        <img src="/assets/pic1.jpg" alt="Paddy Field" className="object-cover w-full h-full opacity-90 transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40 flex flex-col justify-center px-8 sm:px-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl">
            Sri Lanka Paddy Yield & Climate Risk Intelligence
          </h1>
          <p className="text-gray-200 mt-4 text-lg font-medium max-w-xl">
            AI-powered yield forecasting and climate risk early warning system designed for researchers and policymakers.
          </p>
          <div className="mt-8 flex space-x-4">
            <Link to="/prediction" className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors">
              Start Prediction <ArrowRight className="ml-2 -mr-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI Cards */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-500">Avg Historical Yield</h3>
            <div className="p-2 bg-primary/10 rounded-lg"><Target className="h-4 w-4 text-primary" /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {loading ? "..." : `${stats?.avgYield.toLocaleString(undefined, {maximumFractionDigits: 0})} kg/ha`}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-500">System Status</h3>
            <div className="p-2 bg-success/10 rounded-lg"><AlertTriangle className="h-4 w-4 text-success" /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">Normal</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-500">Avg Seasonal Rainfall</h3>
            <div className="p-2 bg-blue-100 rounded-lg"><Droplets className="h-4 w-4 text-blue-600" /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {loading ? "..." : `${stats?.avgRainfall.toFixed(0)} mm`}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-500">Avg Mean Temperature</h3>
            <div className="p-2 bg-orange-100 rounded-lg"><Thermometer className="h-4 w-4 text-orange-600" /></div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {loading ? "..." : `${stats?.avgTemp.toFixed(1)} °C`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-64 border border-gray-200">
           <img src="/assets/pic2.jpg" alt="Agricultural Analysis" className="object-cover w-full h-full opacity-80" />
           <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center p-6 text-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Deep Geographic Insights</h3>
                <p className="text-gray-100 mb-4">Analyze risk and yield across all 25 districts with interactive maps.</p>
                <Link to="/geography" className="inline-flex items-center px-4 py-2 bg-white text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  View Maps
                </Link>
              </div>
           </div>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-64 border border-gray-200">
           <img src="/assets/pic3.jpg" alt="Historical Trends" className="object-cover w-full h-full opacity-80" />
           <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center p-6 text-center">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Historical Analytics</h3>
                <p className="text-gray-100 mb-4">Explore 40 years of climate and agricultural trends.</p>
                <Link to="/analytics" className="inline-flex items-center px-4 py-2 bg-white text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Explore Data
                </Link>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
