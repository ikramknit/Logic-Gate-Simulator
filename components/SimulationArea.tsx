
import React from 'react';
import { Gate, InputValue } from '../types';
import InputSwitch from './InputSwitch';
import OutputLed from './OutputLed';
import LogicGateDisplay from './LogicGateDisplay';

interface SimulationAreaProps {
  gate: Gate;
  inputA: InputValue;
  inputB: InputValue;
  output: InputValue;
  onInputAChange: (value: InputValue) => void;
  onInputBChange: (value: InputValue) => void;
}

const SimulationArea: React.FC<SimulationAreaProps> = ({
  gate,
  inputA,
  inputB,
  output,
  onInputAChange,
  onInputBChange,
}) => {
  const isSingleInput = gate.inputs === 1;

  return (
    <div className="flex justify-center items-center h-64 lg:h-80 relative bg-gray-900/50 rounded-lg p-4 overflow-hidden">
      {/* Wires */}
      <div className="absolute inset-0 z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#4B5563" />
            </marker>
          </defs>
          {/* Input A wire */}
          <path d="M 12% 25% C 25% 25%, 25% 40%, 42% 40%" stroke="#4B5563" strokeWidth="3" fill="none" />
          {/* Input B wire */}
          {!isSingleInput && <path d="M 12% 75% C 25% 75%, 25% 60%, 42% 60%" stroke="#4B5563" strokeWidth="3" fill="none" />}
          {/* Output wire */}
          <path d="M 68% 50% L 88% 50%" stroke="#4B5563" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
        </svg>
      </div>

      {/* Components */}
      <div className="flex justify-between items-center w-full h-full z-10">
        {/* Inputs */}
        <div className="flex flex-col h-full justify-around w-1/5">
          <InputSwitch label="Input A" value={inputA} onChange={onInputAChange} />
          {!isSingleInput && (
            <InputSwitch label="Input B" value={inputB} onChange={onInputBChange} />
          )}
        </div>
        
        {/* Gate */}
        <div className="w-2/5 flex justify-center">
            <LogicGateDisplay gateType={gate.type} />
        </div>

        {/* Output */}
        <div className="w-1/5 flex justify-center">
          <OutputLed label="Output" isOn={output === 1} />
        </div>
      </div>
    </div>
  );
};

export default SimulationArea;
