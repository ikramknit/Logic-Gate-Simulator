import React from 'react';
import { Gate, InputValue } from '../types';

interface TruthTableProps {
  gate: Gate;
  currentInputs: { a: InputValue; b?: InputValue };
}

const TruthTable: React.FC<TruthTableProps> = ({ gate, currentInputs }) => {
  const isSingleInput = gate.inputs === 1;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-700/50">
          <tr>
            <th className="p-3 font-semibold text-sm text-gray-300 uppercase tracking-wider border-b-2 border-slate-600">
              Input A
            </th>
            {!isSingleInput && (
              <th className="p-3 font-semibold text-sm text-gray-300 uppercase tracking-wider border-b-2 border-slate-600">
                Input B
              </th>
            )}
            <th className="p-3 font-semibold text-sm text-gray-300 uppercase tracking-wider border-b-2 border-slate-600">
              Output
            </th>
          </tr>
        </thead>
        <tbody className="bg-slate-800">
          {gate.truthTable.map((row, index) => {
            const isCurrentRow = isSingleInput
              ? row.a === currentInputs.a
              : row.a === currentInputs.a && row.b === currentInputs.b;
            
            return (
              <tr 
                key={index} 
                className={`transition-colors duration-300 ${isCurrentRow ? 'bg-red-500/20' : ''}`}
              >
                <td className={`p-3 font-mono text-center border-t border-slate-700 ${isCurrentRow ? 'text-red-300' : 'text-gray-400'}`}>{row.a}</td>
                {!isSingleInput && (
                  <td className={`p-3 font-mono text-center border-t border-slate-700 ${isCurrentRow ? 'text-red-300' : 'text-gray-400'}`}>{row.b}</td>
                )}
                <td className={`p-3 font-mono text-center font-bold border-t border-slate-700 ${isCurrentRow ? 'text-red-300' : 'text-gray-400'}`}>{row.out}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TruthTable;