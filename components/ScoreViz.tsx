import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CalculationResult, TermResult } from '../types';

interface ScoreVizProps {
  result: CalculationResult;
}

export const ScoreViz: React.FC<ScoreVizProps> = ({ result }) => {
  const data = (Object.values(result.terms) as TermResult[]).map((term) => ({
    name: term.label,
    fullLabel: term.description,
    score: term.score,
    rawValue: term.raw,
  }));

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-lg">
          <p className="font-bold text-slate-800">{item.name}</p>
          <p className="text-xs text-slate-500 mb-2">{item.fullLabel}</p>
          <p className="text-blue-600 font-mono text-sm">
            Contribution: {item.score.toFixed(14)}
          </p>
          <p className="text-slate-500 font-mono text-xs">
            Raw Value: {item.rawValue.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 10, // Reduced right margin to give more space
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 10, fill: '#64748b' }} // Reduced font size to 10px
            interval={0} // Force show all labels
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            hide 
            domain={[0, 'auto']} 
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9' }} />
          <Bar dataKey="score" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={`hsl(${210 + index * 10}, 80%, 60%)`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};