import React, { useState, useMemo } from 'react';
import { GateType, InputValue } from '../../types';
import { GATES, getGateByType } from '../../constants';
import { calculateOutput } from '../../services/logicService';
import SimulationArea from '../SimulationArea';
import TruthTable from '../TruthTable';

const BasicGatesSim: React.FC = () => {
  const [selectedGateType, setSelectedGateType] = useState<GateType>(GateType.AND);
  const [inputA, setInputA] = useState<InputValue>(0);
  const [inputB, setInputB] = useState<InputValue>(0);

  const selectedGate = useMemo(() => getGateByType(selectedGateType), [selectedGateType]);

  const output = useMemo(() => {
    if (!selectedGate) return 0;
    return calculateOutput(selectedGate.type, inputA, inputB);
  }, [selectedGate, inputA, inputB]);

  const handleGateSelect = (gateType: GateType) => {
    setSelectedGateType(gateType);
    setInputA(0);
    setInputB(0);
  };
  
  if (!selectedGate) {
    return <div className="text-red-500">Error: Gate not found</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
        {GATES.map((gate) => {
          const isSelected = gate.type === selectedGateType;
          return (
            <button
              key={gate.type}
              onClick={() => handleGateSelect(gate.type)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-400 ${
                isSelected ? 'bg-red-600 text-white' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              {gate.type}
            </button>
          );
        })}
      </div>
      <SimulationArea
        gate={selectedGate}
        inputA={inputA}
        inputB={inputB}
        output={output}
        onInputAChange={setInputA}
        onInputBChange={setInputB}
      />
      <div>
        <h3 className="text-xl font-semibold mb-2 text-gray-300">Details</h3>
        <p className="text-gray-400 mb-4">{selectedGate.description}</p>
        <TruthTable gate={selectedGate} currentInputs={{ a: inputA, b: inputB }} />
      </div>
    </div>
  );
};

export default BasicGatesSim;
