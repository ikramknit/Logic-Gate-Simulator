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
  
  const wireOnColor = 'stroke-red-500';
  const wireOffColor = 'stroke-slate-600';

  return (
    <div className="flex justify-center items-center h-80 lg:h-96 relative bg-slate-900/50 rounded-lg p-4 overflow-hidden">
      {/* Background Pattern */}
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 z-0">
        <defs>
          <pattern id="smallGrid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(100, 116, 139, 0.2)" strokeWidth="0.5"/>
          </pattern>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="url(#smallGrid)"/>
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(100, 116, 139, 0.4)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      
      {/* Wires */}
      <div className="absolute inset-0 z-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="overflow-visible">
          {/* Input A wire */}
          <path d={isSingleInput ? "M 15% 50% C 25% 50%, 25% 50%, 40% 50%" : "M 15% 25% C 25% 25%, 25% 40%, 40% 40%"} className={`transition-all duration-200 ${inputA ? wireOnColor : wireOffColor}`} strokeWidth="4" fill="none" />
          {/* Input B wire */}
          {!isSingleInput && <path d="M 15% 75% C 25% 75%, 25% 60%, 40% 60%" className={`transition-all duration-200 ${inputB ? wireOnColor : wireOffColor}`} strokeWidth="4" fill="none" />}
          {/* Output wire */}
          <path d="M 60% 50% L 85% 50%" className={`transition-all duration-200 ${output ? wireOnColor : wireOffColor}`} strokeWidth="4" fill="none" />
        </svg>
      </div>

      {/* Components */}
      <div className="flex justify-between items-center w-full h-full z-20">
        {/* Inputs */}
        <div className="flex flex-col h-full justify-around w-1/5 items-center">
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