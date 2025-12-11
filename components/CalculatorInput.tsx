import React from 'react';

interface CalculatorInputProps {
  label: string;
  subLabel: string;
  value: number;
  onChange: (val: number) => void;
  id: string;
}

export const CalculatorInput: React.FC<CalculatorInputProps> = ({
  label,
  subLabel,
  value,
  onChange,
  id,
}) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-blue-300 transition-colors duration-200">
      <div className="flex flex-col">
        <label htmlFor={id} className="text-sm font-bold text-slate-700 mb-1">
          {label}
        </label>
        <span className="text-xs text-slate-500 mb-2 h-4">{subLabel}</span>
        <input
          type="number"
          id={id}
          min="0"
          step="any"
          value={value === 0 ? '' : value}
          placeholder="0"
          onChange={(e) => {
            const val = parseFloat(e.target.value);
            onChange(isNaN(val) ? 0 : val);
          }}
          className="w-full p-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 font-mono text-right text-lg"
        />
      </div>
    </div>
  );
};