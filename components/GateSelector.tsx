import React from 'react';
import { Gate, GateType } from '../types';

interface GateSelectorProps {
  gates: Gate[];
  selectedGateType: GateType;
  onSelect: (gateType: GateType) => void;
}

const GateSelector: React.FC<GateSelectorProps> = ({ gates, selectedGateType, onSelect }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-2xl shadow-red-500/10 h-full">
      <h2 className="text-xl font-semibold mb-4 text-red-400 border-b-2 border-slate-700 pb-2">
        Select a Gate
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {gates.map((gate) => {
          const isSelected = gate.type === selectedGateType;
          return (
            <button
              key={gate.type}
              onClick={() => onSelect(gate.type)}
              className={`
                px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-400
                ${isSelected 
                  ? 'bg-red-600 text-white shadow-lg' 
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600 hover:text-white'
                }
              `}
            >
              {gate.type}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default GateSelector;