import React, { useState, useMemo, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { AlertCircle, CheckCircle, RefreshCw } from 'lucide-react';

// Simulating a dataset
const generatePopulation = (size: number, mean: number, stdDev: number): number[] => {
  // Box-Muller transform for normal distribution
  const data: number[] = [];
  for (let i = 0; i < size; i++) {
    const u = 1 - Math.random();
    const v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    let val = z * stdDev + mean;
    val = Math.max(0, Math.min(100, val)); // Clamp between 0 and 100
    data.push(val);
  }
  return data;
};

const BiasAudit: React.FC = () => {
  const [threshold, setThreshold] = useState<number>(60);
  
  // Generate data only once on mount to simulate a static dataset we are auditing
  const { groupA, groupB } = useMemo(() => {
    // Group A: Historically advantaged (higher mean score)
    // Group B: Historically disadvantaged (lower mean score due to systemic factors)
    return {
      groupA: generatePopulation(500, 65, 15), 
      groupB: generatePopulation(500, 50, 15),
    };
  }, []);

  const metrics = useMemo(() => {
    const approvedA = groupA.filter(score => score >= threshold).length;
    const approvedB = groupB.filter(score => score >= threshold).length;
    
    const rateA = (approvedA / groupA.length);
    const rateB = (approvedB / groupB.length);
    
    // 80% rule calculation (Disparate Impact Ratio)
    const impactRatio = rateA > 0 ? rateB / rateA : 0;

    return {
      rateA: (rateA * 100).toFixed(1),
      rateB: (rateB * 100).toFixed(1),
      approvedA,
      approvedB,
      totalA: groupA.length,
      totalB: groupB.length,
      impactRatio: impactRatio.toFixed(2),
      isFair: impactRatio >= 0.8 && impactRatio <= 1.25
    };
  }, [groupA, groupB, threshold]);

  const chartData = [
    {
      name: 'Group A (Advantaged)',
      'Approval Rate': parseFloat(metrics.rateA),
      fill: '#6366f1' // Indigo 500
    },
    {
      name: 'Group B (Disadvantaged)',
      'Approval Rate': parseFloat(metrics.rateB),
      fill: '#ec4899' // Pink 500
    }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">Algorithmic Bias Audit Simulator</h2>
        <p className="text-slate-300 max-w-2xl mx-auto">
          Explore how adjusting the <strong>Decision Threshold</strong> impacts fairness between two demographic groups.
          This simulation mimics a loan approval algorithm where a score determines eligibility.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls & Metrics Panel */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-6 border border-slate-100">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Approval Threshold Score: <span className="text-indigo-600 font-bold text-lg">{threshold}</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0 (Approve All)</span>
              <span>100 (Reject All)</span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="font-semibold text-slate-800">Audit Metrics</h3>
            
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Group A Approval</span>
              <span className="font-mono font-bold text-indigo-600">{metrics.rateA}%</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Group B Approval</span>
              <span className="font-mono font-bold text-pink-500">{metrics.rateB}%</span>
            </div>

            <div className={`p-4 rounded-lg border-l-4 ${metrics.isFair ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`}>
              <div className="flex items-start gap-3">
                {metrics.isFair ? <CheckCircle className="text-green-600 shrink-0" size={20} /> : <AlertCircle className="text-red-600 shrink-0" size={20} />}
                <div>
                  <div className="text-sm font-bold text-slate-800">Disparate Impact Ratio: {metrics.impactRatio}</div>
                  <p className="text-xs text-slate-600 mt-1">
                    {metrics.isFair 
                      ? "The algorithm meets the 4/5ths rule (0.80+) for fairness." 
                      : "The algorithm fails the 4/5ths rule. It disproportionately favors Group A."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization Panel */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 border border-slate-100 flex flex-col">
          <h3 className="font-semibold text-slate-800 mb-6">Impact Analysis</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} unit="%" />
                <YAxis type="category" dataKey="name" width={150} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend />
                <Bar dataKey="Approval Rate" radius={[0, 4, 4, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-sm text-slate-500 bg-slate-50 p-4 rounded-lg">
            <strong>Interpretation:</strong> If the bars are significantly different in length, the model is exhibiting disparate impact based on the selected threshold. To fix this, one might consider different thresholds for different groups (Group Fairness) or improving the model features to remove proxy bias.
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiasAudit;