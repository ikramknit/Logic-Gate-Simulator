import React, { useState, useMemo } from 'react';
import { GateType, InputValue } from '../../types';
import { calculateOutput } from '../../services/logicService';
import InputSwitch from '../InputSwitch';
import OutputLed from '../OutputLed';
import LogicGateDisplay from '../LogicGateDisplay';
import Workbench from '../Workbench';
import Wire from '../Wire';

type Theorem = 1 | 2;

const DeMorgansSim: React.FC = () => {
  const [selectedTheorem, setSelectedTheorem] = useState<Theorem>(1);
  const [inputA, setInputA] = useState<InputValue>(0);
  const [inputB, setInputB] = useState<InputValue>(0);

  const { outputLHS, outputRHS, equationLHS, equationRHS } = useMemo(() => {
    if (selectedTheorem === 1) {
      // (A.B)' = A' + B'
      const lhs = calculateOutput(GateType.NAND, inputA, inputB);
      const notA = calculateOutput(GateType.NOT, inputA, 0);
      const notB = calculateOutput(GateType.NOT, inputB, 0);
      const rhs = calculateOutput(GateType.OR, notA, notB);
      return { outputLHS: lhs, outputRHS: rhs, equationLHS: '(A . B)' , equationRHS: "A' + B'" };
    } else {
      // (A+B)' = A' . B'
      const lhs = calculateOutput(GateType.NOR, inputA, inputB);
      const notA = calculateOutput(GateType.NOT, inputA, 0);
      const notB = calculateOutput(GateType.NOT, inputB, 0);
      const rhs = calculateOutput(GateType.AND, notA, notB);
      return { outputLHS: lhs, outputRHS: rhs, equationLHS: '(A + B)' , equationRHS: "A' . B'" };
    }
  }, [selectedTheorem, inputA, inputB]);

  const renderLHS = () => {
      const gate = selectedTheorem === 1 ? GateType.NAND : GateType.NOR;
      return (
        <div className="w-full h-full relative">
            <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
                <Wire path="M 5% 25% C 15% 25%, 25% 40%, 40% 40%" isOn={inputA === 1} />
                <Wire path="M 5% 75% C 15% 75%, 25% 60%, 40% 60%" isOn={inputB === 1} />
                <Wire path="M 60% 50% L 85% 50%" isOn={outputLHS === 1} />
            </svg>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"><LogicGateDisplay gateType={gate} /></div>
        </div>
      );
  };
  
  const renderRHS = () => {
      const finalGate = selectedTheorem === 1 ? GateType.OR : GateType.AND;
      return (
        <div className="w-full h-full relative">
            <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
                <Wire path="M 5% 25% L 20% 25%" isOn={inputA === 1} />
                <Wire path="M 5% 75% L 20% 75%" isOn={inputB === 1} />
                <Wire path="M 40% 25% C 50% 25%, 50% 40%, 60% 40%" isOn={inputA === 0} />
                <Wire path="M 40% 75% C 50% 75%, 50% 60%, 60% 60%" isOn={inputB === 0} />
                <Wire path="M 80% 50% L 95% 50%" isOn={outputRHS === 1} />
            </svg>
             <div className="absolute top-1/4 left-[30%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={GateType.NOT} /></div>
             <div className="absolute top-3/4 left-[30%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={GateType.NOT} /></div>
             <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={finalGate} /></div>
        </div>
      )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => { setSelectedTheorem(1); setInputA(0); setInputB(0); }} className={`px-4 py-2 rounded-lg text-sm font-medium ${selectedTheorem === 1 ? 'bg-red-600 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}>Theorem 1</button>
        <button onClick={() => { setSelectedTheorem(2); setInputA(0); setInputB(0); }} className={`px-4 py-2 rounded-lg text-sm font-medium ${selectedTheorem === 2 ? 'bg-red-600 text-white' : 'bg-slate-700 hover:bg-slate-600'}`}>Theorem 2</button>
      </div>

       <div className="grid md:grid-cols-2 gap-4 items-center">
            <div className="font-mono text-center text-lg text-red-300 bg-slate-900/50 p-2 rounded-md">{equationLHS}</div>
            <div className="font-mono text-center text-lg text-red-300 bg-slate-900/50 p-2 rounded-md">{equationRHS}</div>
      </div>

      <Workbench height="h-[300px]">
        <div className="flex justify-between items-center w-full h-full z-20">
            <div className="w-[15%] flex flex-col h-full justify-around items-center">
              <InputSwitch label="Input A" value={inputA} onChange={setInputA} />
              <InputSwitch label="Input B" value={inputB} onChange={setInputB} />
            </div>
            <div className="flex-1 h-full border-x-2 border-slate-700">{renderLHS()}</div>
            <div className="w-[10%] flex justify-center"><OutputLed label="LHS" isOn={outputLHS === 1} /></div>
        </div>
      </Workbench>

       <Workbench height="h-[300px]">
        <div className="flex justify-between items-center w-full h-full z-20">
            <div className="w-[15%] flex flex-col h-full justify-around items-center">
              <div className="text-gray-500">Inputs Shared</div>
            </div>
            <div className="flex-1 h-full border-x-2 border-slate-700">{renderRHS()}</div>
            <div className="w-[10%] flex justify-center"><OutputLed label="RHS" isOn={outputRHS === 1} /></div>
        </div>
      </Workbench>

      <div className="text-center p-4 rounded-lg bg-slate-700/50">
        <p className="text-gray-300">Observe that for any combination of inputs A and B, the output of the Left-Hand Side (LHS) circuit is always identical to the output of the Right-Hand Side (RHS) circuit, thus verifying the theorem.</p>
        <p className={`text-xl font-bold mt-2 ${outputLHS === outputRHS ? 'text-green-400' : 'text-red-500'}`}>
          {outputLHS === outputRHS ? 'Verification Successful: LHS = RHS' : 'Verification Failed: LHS != RHS'}
        </p>
      </div>
    </div>
  );
};

export default DeMorgansSim;
