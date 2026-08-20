import { ArrowDown, Database, Cpu, Activity, Server, Layout } from 'lucide-react';

export default function Methodology() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Methodology & Limitations</h2>
        <p className="text-gray-500 mt-1">Understanding the data pipeline, modeling approach, and research boundaries.</p>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-8 text-center">System Architecture & Pipeline</h3>
        
        <div className="max-w-2xl mx-auto space-y-2">
          {/* Pipeline Steps */}
          <div className="flex flex-col items-center">
            <div className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center"><Database className="h-5 w-5 text-gray-500 mr-3" /><span className="font-medium text-gray-800">Historical Data Sources (Sri Lanka Dept. of Census & Statistics, NASA POWER)</span></div>
            </div>
            <ArrowDown className="h-6 w-6 text-gray-400 my-2" />
            
            <div className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center"><Cpu className="h-5 w-5 text-gray-500 mr-3" /><span className="font-medium text-gray-800">Data Preparation & Cleaning</span></div>
            </div>
            <ArrowDown className="h-6 w-6 text-gray-400 my-2" />
            
            <div className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center"><Activity className="h-5 w-5 text-gray-500 mr-3" /><span className="font-medium text-gray-800">Climate Feature Engineering & Anomaly Detection</span></div>
            </div>
            <ArrowDown className="h-6 w-6 text-gray-400 my-2" />

            <div className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center"><span className="font-medium text-blue-900">Temporal Split (Train: 1983–2012, Val: 2013–2018, Test: 2019–2025)</span></div>
            </div>
            <ArrowDown className="h-6 w-6 text-blue-400 my-2" />
            
            <div className="w-full grid grid-cols-2 gap-4">
               <div className="flex items-center justify-center p-4 bg-primary/10 rounded-lg border border-primary/20 text-primary font-bold">
                 Yield Model (Random Forest)
               </div>
               <div className="flex items-center justify-center p-4 bg-warning/10 rounded-lg border border-warning/20 text-warning font-bold">
                 Risk Model (Logistic Regression)
               </div>
            </div>
            <ArrowDown className="h-6 w-6 text-gray-400 my-4" />
            
            <div className="w-full flex items-center justify-center p-4 bg-gray-900 rounded-lg border border-gray-800 text-white font-bold">
              <Server className="h-5 w-5 mr-3 text-gray-300" /> Production Engine (FastAPI)
            </div>
            <ArrowDown className="h-6 w-6 text-gray-400 my-2" />
            
            <div className="w-full flex items-center justify-center p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-md text-white font-bold text-lg">
              <Layout className="h-6 w-6 mr-3 text-white" /> React Dashboard Interface
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Research Limitations</h3>
        <div className="space-y-6">
          
          <div className="flex">
            <div className="flex-shrink-0"><div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">1</div></div>
            <div className="ml-4">
              <h4 className="text-lg font-bold text-gray-900">Missing Irrigation & Intervention Data</h4>
              <p className="mt-1 text-gray-600 leading-relaxed">The dataset lacks information on human interventions, such as emergency reservoir releases during droughts. If a district experiences severe drought but crops survive due to irrigation, the model will generate a "false positive" severe risk warning because it only sees the climate shock.</p>
            </div>
          </div>
          
          <div className="flex">
            <div className="flex-shrink-0"><div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">2</div></div>
            <div className="ml-4">
              <h4 className="text-lg font-bold text-gray-900">Missing Biological Factors</h4>
              <p className="mt-1 text-gray-600 leading-relaxed">The model does not explicitly account for sudden policy changes (e.g., the 2021 fertilizer ban), pest outbreaks, or diseases. Yield shocks caused purely by these non-climate factors will not be predicted by this system.</p>
            </div>
          </div>
          
          <div className="flex">
            <div className="flex-shrink-0"><div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold">3</div></div>
            <div className="ml-4">
              <h4 className="text-lg font-bold text-gray-900">NASA POWER Resolution</h4>
              <p className="mt-1 text-gray-600 leading-relaxed">Climate features are derived from satellite grid data (NASA POWER). Very localized micro-climate events (e.g., a flood destroying a single village's crop while the rest of the district is fine) may evade detection at the district-wide aggregated level.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
