import React, { useState, useMemo } from 'react';
import { CalculatorInput } from './components/CalculatorInput';
import { ScoreViz } from './components/ScoreViz';
import { 
  MetricValues, 
  CalculationMode, 
  CalculationResult, 
  TermResult 
} from './types';
import { 
  SINGLE_YEAR_CONSTANTS, 
  CAREER_CONSTANTS, 
  METRIC_LABELS 
} from './constants';
import { 
  Calculator, 
  TrendingUp, 
  Info, 
  RotateCcw,
  BookOpen,
  Calendar,
  Sigma,
  Settings,
  X,
  Save,
  Table
} from 'lucide-react';

const INITIAL_METRICS: MetricValues = {
  NC: 0,
  H: 0,
  Hm: 0,
  NCS: 0,
  NCSF: 0,
  NCSFL: 0,
};

const App: React.FC = () => {
  // State holds metrics separately for each mode
  const [allMetrics, setAllMetrics] = useState<Record<CalculationMode, MetricValues>>({
    [CalculationMode.SINGLE_YEAR]: { ...INITIAL_METRICS },
    [CalculationMode.CAREER]: { ...INITIAL_METRICS },
  });

  // State holds constants separately for each mode (allows customization)
  const [constants, setConstants] = useState<Record<CalculationMode, MetricValues>>({
    [CalculationMode.SINGLE_YEAR]: { ...SINGLE_YEAR_CONSTANTS },
    [CalculationMode.CAREER]: { ...CAREER_CONSTANTS },
  });
  
  const [mode, setMode] = useState<CalculationMode>(CalculationMode.SINGLE_YEAR);
  const [showSettings, setShowSettings] = useState(false);

  // Derive current metrics and constants based on selected mode
  const metrics = allMetrics[mode];
  const currentConstants = constants[mode];

  // Real-time calculation
  const result: CalculationResult = useMemo(() => {
    let totalScore = 0;
    const terms = {} as any;

    (Object.keys(metrics) as Array<keyof MetricValues>).forEach((key) => {
      const val = Math.max(0, metrics[key]); // Ensure non-negative input
      const maxLog = currentConstants[key];
      
      // Explicit Formula: Term = LN(Value + 1) / maxlog
      const lnValuePlusOne = Math.log(val + 1);
      const score = maxLog > 0 ? lnValuePlusOne / maxLog : 0;
      
      totalScore += score;

      terms[key] = {
        raw: val,
        logVal: lnValuePlusOne,
        maxLog,
        score,
        label: METRIC_LABELS[key].label,
        description: METRIC_LABELS[key].description,
      } as TermResult;
    });

    return { terms, totalScore };
  }, [metrics, currentConstants]);

  const handleInputChange = (key: keyof MetricValues, val: number) => {
    setAllMetrics((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        [key]: val,
      },
    }));
  };

  const handleConstantChange = (key: keyof MetricValues, val: number) => {
    setConstants((prev) => ({
      ...prev,
      [mode]: {
        ...prev[mode],
        [key]: val,
      },
    }));
  };

  const handleResetMetrics = () => {
    setAllMetrics((prev) => ({
      ...prev,
      [mode]: { ...INITIAL_METRICS },
    }));
  };

  const handleResetConstants = () => {
    setConstants((prev) => ({
      ...prev,
      [mode]: mode === CalculationMode.SINGLE_YEAR ? { ...SINGLE_YEAR_CONSTANTS } : { ...CAREER_CONSTANTS },
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Calculator size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">C-Score Calculator</h1>
              <p className="text-xs text-slate-500">Top 2% Scientist Methodology (2025 Data)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-slate-100 p-1 rounded-lg mr-2">
              <button
                onClick={() => setMode(CalculationMode.SINGLE_YEAR)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all ${
                  mode === CalculationMode.SINGLE_YEAR
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span className="hidden sm:inline">Single Year</span>
                </div>
              </button>
              <button
                onClick={() => setMode(CalculationMode.CAREER)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all ${
                  mode === CalculationMode.CAREER
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BookOpen size={14} />
                  <span className="hidden sm:inline">Career</span>
                </div>
              </button>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              title="Configure Constants"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Result Summary Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-6 text-white mb-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-blue-100 font-medium mb-1 uppercase tracking-wider text-xs">Composite Score (C-Score)</h2>
            <div className="text-4xl md:text-5xl font-bold tracking-tight font-mono">
              {result.totalScore.toFixed(14)}
            </div>
            <div className="flex flex-col gap-1 mt-2">
              <p className="text-blue-200 text-sm flex items-center gap-2">
                <TrendingUp size={16} />
                Sum of 6 log-normalized metrics
              </p>
              <p className="text-blue-300/80 text-xs font-mono bg-blue-800/30 px-2 py-1 rounded w-fit flex items-center gap-2">
                <Sigma size={12} />
                Formula: ln(Value + 1) / maxLog
              </p>
            </div>
          </div>
          <div className="mt-6 md:mt-0 flex gap-3 relative z-10">
             <button 
              onClick={handleResetMetrics}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Inputs Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Info size={18} className="text-blue-500" />
                Input Metrics
              </h3>
              <span className="text-xs text-slate-400 italic">Enter values below for {mode === CalculationMode.SINGLE_YEAR ? 'Single Year' : 'Career'}</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(Object.keys(METRIC_LABELS) as Array<keyof MetricValues>).map((key) => (
                <CalculatorInput
                  key={key}
                  id={key}
                  label={METRIC_LABELS[key].label}
                  subLabel={METRIC_LABELS[key].description}
                  value={metrics[key]}
                  onChange={(val) => handleInputChange(key, val)}
                />
              ))}
            </div>
          </div>

          {/* Visualization Column */}
          <div className="md:col-span-1 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Table size={18} className="text-blue-500"/>
                Analysis
              </h3>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                <ScoreViz result={result} />
                
                {/* Detailed Breakdown Table */}
                <div className="mt-6 overflow-x-auto">
                   <table className="w-full text-left text-xs">
                     <thead>
                       <tr className="border-b border-slate-200 text-slate-500">
                         <th className="pb-2 font-medium pl-2">Metric</th>
                         <th className="pb-2 font-medium text-right pr-2">Score</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                       {Object.values(result.terms).map((term) => (
                         <tr key={term.label} className="hover:bg-slate-50">
                           <td className="py-2 pl-2 font-medium text-slate-700">{term.label}</td>
                           <td className="py-2 pr-2 text-right font-mono font-bold text-blue-600">{term.score.toFixed(14)}</td>
                         </tr>
                       ))}
                       <tr className="bg-slate-50 border-t border-slate-200">
                         <td className="py-2 pl-2 font-bold text-slate-800">Total</td>
                         <td className="py-2 pr-2 text-right font-mono font-bold text-lg text-blue-700">{result.totalScore.toFixed(14)}</td>
                       </tr>
                     </tbody>
                   </table>
                   <p className="text-[10px] text-slate-400 mt-2 text-center">
                     Showing 14 decimal places for precision comparison.
                   </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
              <div>
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Settings size={18} className="text-slate-500" />
                  Configuration
                </h3>
                <p className="text-xs text-slate-500">Edit Max Log constants for {mode === CalculationMode.SINGLE_YEAR ? 'Single Year' : 'Career'}</p>
              </div>
              <button 
                onClick={() => setShowSettings(false)}
                className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-700 mb-4">
                <strong>Precision Tip:</strong> Constants are often derived from <code>ln(max_value + 1)</code>. 
                <br/>
                For 9-decimal place accuracy matches with Excel, enter constants with high precision (e.g. <code>11.350418</code> instead of <code>11.350</code>).
              </div>

              <div className="grid grid-cols-1 gap-4">
                {(Object.keys(METRIC_LABELS) as Array<keyof MetricValues>).map((key) => (
                  <div key={key} className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <label className="text-sm font-medium text-slate-700 block">{METRIC_LABELS[key].label}</label>
                      <span className="text-xs text-slate-400">{METRIC_LABELS[key].description}</span>
                    </div>
                    <div className="w-32">
                       <input
                        type="number"
                        step="any"
                        value={currentConstants[key]}
                        onChange={(e) => handleConstantChange(key, parseFloat(e.target.value) || 0)}
                        className="w-full p-2 bg-white border border-slate-200 rounded-md text-right font-mono text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
              <button
                onClick={handleResetConstants}
                className="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-2 rounded hover:bg-red-50 transition-colors"
              >
                Reset to Defaults
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm transition-colors flex items-center gap-2"
              >
                <Save size={16} />
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="max-w-4xl mx-auto px-4 py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} C-Score Calculator.</p>
        <p className="mt-1 text-xs">Data constants based on Stanford/Elsevier 2025 data snapshot. Values are estimated.</p>
      </footer>
    </div>
  );
};

export default App;