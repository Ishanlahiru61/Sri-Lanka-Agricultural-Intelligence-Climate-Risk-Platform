import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, Target, ShieldCheck, Activity } from 'lucide-react';

export default function Performance() {
  const [modelInfo, setModelInfo] = useState<any>(null);

  useEffect(() => {
    axios.get('/api/model-info')
      .then(res => setModelInfo(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Model Performance & Validation</h2>
        <p className="text-gray-500 mt-1">Review the production engine's predictive metrics and automated testing results.</p>
      </div>

      {!modelInfo ? (
         <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Target className="h-32 w-32" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Yield Prediction Model</h3>
              <p className="text-primary font-semibold mb-6">{modelInfo.yield_model.type}</p>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Test MAE</p>
                  <p className="text-3xl font-extrabold text-gray-900">{modelInfo.yield_model.test_mae} <span className="text-base font-medium text-gray-500">kg/ha</span></p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Test RMSE</p>
                  <p className="text-3xl font-extrabold text-gray-900">{modelInfo.yield_model.test_rmse} <span className="text-base font-medium text-gray-500">kg/ha</span></p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Test R²</p>
                  <p className="text-2xl font-bold text-gray-900">{modelInfo.yield_model.test_r2}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Baseline Improvement</p>
                  <p className="text-2xl font-bold text-success">+{modelInfo.yield_model.baseline_improvement_pct}%</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Activity className="h-32 w-32" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Climate Risk Model</h3>
              <p className="text-warning font-semibold mb-6">{modelInfo.risk_model.type} (Early Warning)</p>
              
              <div className="grid grid-cols-1 gap-y-6">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Severe Risk PR-AUC</p>
                  <p className="text-4xl font-extrabold text-gray-900">{modelInfo.risk_model.pr_auc}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-100 mt-4">
                  <h4 className="font-semibold text-orange-800 mb-1">Early Warning Indicator</h4>
                  <p className="text-sm text-orange-700">This model detects climate patterns historically associated with yield shocks. It is intentionally sensitive and may produce false positives where human intervention (e.g., emergency irrigation) occurred.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center mb-6">
              <ShieldCheck className="h-6 w-6 text-success mr-2" />
              <h3 className="text-xl font-bold text-gray-900">Production Engine Validation Suite</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(modelInfo.validation_status).filter(([k]) => k !== 'overall').map(([key]) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <span className="text-sm font-medium text-gray-700 capitalize">{key.replace('_', ' ')}</span>
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
              ))}
            </div>
            
            <div className="mt-6 text-center pt-6 border-t border-gray-100">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-success/10 text-success">
                {modelInfo.validation_status.overall}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
