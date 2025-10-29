import React from 'react';
import { Experiment } from '../types';

interface ExperimentSelectorProps {
  experiments: Experiment[];
  selectedExperimentId: number;
  onSelect: (id: number) => void;
}

const ExperimentSelector: React.FC<ExperimentSelectorProps> = ({ experiments, selectedExperimentId, onSelect }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-2xl shadow-red-500/10 h-full">
      <h2 className="text-xl font-semibold mb-4 text-red-400 border-b-2 border-slate-700 pb-2">
        List of Practicals
      </h2>
      <div className="space-y-2">
        {experiments.map((exp) => {
          const isSelected = exp.id === selectedExperimentId;
          return (
            <button
              key={exp.id}
              onClick={() => onSelect(exp.id)}
              className={`
                w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-400
                flex items-start gap-3
                ${isSelected 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600 hover:text-white'
                }
              `}
            >
              <span className={`font-bold ${isSelected ? 'text-white' : 'text-red-400'}`}>{exp.id}.</span>
              <span>{exp.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ExperimentSelector;
