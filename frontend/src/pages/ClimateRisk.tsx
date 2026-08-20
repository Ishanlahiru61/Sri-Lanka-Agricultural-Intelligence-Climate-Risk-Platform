import { AlertTriangle, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ClimateRisk() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Climate Risk Early Warning</h2>
        <p className="text-gray-500 mt-1">Understanding the risk modeling framework.</p>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-xl">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-6 w-6 text-amber-600" />
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-bold text-amber-800">Indicator, Not Guarantee</h3>
            <p className="mt-2 text-sm text-amber-700 leading-relaxed">
              The risk model is an <strong>EARLY WARNING INDICATOR</strong>. A high "Severe Risk" probability means that current climate anomalies strongly match historical patterns where yield shocks occurred. It does NOT guarantee crop failure, as human interventions (irrigation) or localized factors can mitigate climate shocks.
            </p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border-t-4 border-t-success shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">Normal</h3>
          <p className="mt-2 text-gray-600 text-sm">Yield is predicted to remain within normal historical boundaries (above the 25th percentile).</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-t-4 border-t-warning shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">Moderate Risk</h3>
          <p className="mt-2 text-gray-600 text-sm">Elevated risk of yield dropping below the 25th percentile baseline. Caution advised.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-t-4 border-t-danger shadow-sm">
          <h3 className="text-xl font-bold text-gray-900">Severe Risk</h3>
          <p className="mt-2 text-gray-600 text-sm">High likelihood of yield falling below the 10th percentile baseline. Immediate assessment required.</p>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center">
         <Info className="h-12 w-12 text-blue-500 mx-auto mb-4" />
         <h3 className="text-xl font-bold text-gray-900 mb-2">Analyze Risk in Action</h3>
         <p className="text-gray-600 max-w-lg mx-auto mb-6">Use the interactive prediction tool to generate specific risk probability distributions based on live climate inputs.</p>
         <Link to="/prediction" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-primary hover:bg-primary/90 transition-colors">
            Go to Yield Prediction
         </Link>
      </div>

    </div>
  );
}
