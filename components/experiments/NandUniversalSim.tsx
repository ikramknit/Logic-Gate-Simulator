import React, { useState, useMemo } from 'react';
import { GateType, InputValue } from '../../types';
import { calculateOutput } from '../../services/logicService';
import { getGateByType } from '../../constants';
import InputSwitch from '../InputSwitch';
import OutputLed from '../OutputLed';
import LogicGateDisplay from '../LogicGateDisplay';
import Workbench from '../Workbench';
import Wire from '../Wire';
import TruthTable from '../TruthTable';

type TargetGate = GateType.NOT | GateType.AND | GateType.OR;

const NandUniversalSim: React.FC = () => {
  const [targetGate, setTargetGate] = useState<TargetGate>(GateType.NOT);
  const [inputA, setInputA] = useState<InputValue>(0);
  const [inputB, setInputB] = useState<InputValue>(0);

  const { output, truthTable, description, isSingleInput, intermediateValues } = useMemo(() => {
    const originalGate = getGateByType(targetGate)!;
    let out: InputValue = 0;
    let intermediates: { [key: string]: InputValue } = {};

    switch (targetGate) {
      case GateType.NOT:
        out = calculateOutput(GateType.NAND, inputA, inputA);
        break;
      case GateType.AND:
        const c1 = calculateOutput(GateType.NAND, inputA, inputB);
        out = calculateOutput(GateType.NAND, c1, c1);
        intermediates = { c1 };
        break;
      case GateType.OR:
        const notA = calculateOutput(GateType.NAND, inputA, inputA);
        const notB = calculateOutput(GateType.NAND, inputB, inputB);
        out = calculateOutput(GateType.NAND, notA, notB);
        intermediates = { notA, notB };
        break;
    }

    return {
      output: out,
      truthTable: originalGate.truthTable,
      description: originalGate.description,
      isSingleInput: originalGate.inputs === 1,
      intermediateValues: intermediates,
    };
  }, [targetGate, inputA, inputB]);
  
  const targetGates: { type: TargetGate, label: string }[] = [
      { type: GateType.NOT, label: 'Build NOT Gate' },
      { type: GateType.AND, label: 'Build AND Gate' },
      { type: GateType.OR, label: 'Build OR Gate' },
  ];

  const renderCircuit = () => {
    switch(targetGate) {
      case GateType.NOT:
        return (
          <div className="w-full h-full relative">
            <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
              <Wire path="M 15% 50% C 25% 50%, 25% 40%, 40% 40%" isOn={inputA === 1} />
              <Wire path="M 15% 50% C 25% 50%, 25% 60%, 40% 60%" isOn={inputA === 1} />
              <Wire path="M 60% 50% L 85% 50%" isOn={output === 1} />
            </svg>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <LogicGateDisplay gateType={GateType.NAND} />
            </div>
          </div>
        );
      case GateType.AND:
        return (
           <div className="w-full h-full relative">
            <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
              <Wire path="M 15% 25% C 25% 25%, 25% 20%, 35% 20%" isOn={inputA === 1} />
              <Wire path="M 15% 75% C 25% 75%, 25% 35%, 35% 35%" isOn={inputB === 1} />
              <Wire path="M 55% 27% C 65% 27%, 65% 40%, 70% 40%" isOn={intermediateValues.c1 === 1} />
              <Wire path="M 55% 27% C 65% 27%, 65% 60%, 70% 60%" isOn={intermediateValues.c1 === 1} />
              <Wire path="M 90% 50% L 95% 50%" isOn={output === 1} />
            </svg>
            <div className="absolute top-[27%] left-[45%] -translate-x-1/2 -translate-y-1/2 scale-75">
                <LogicGateDisplay gateType={GateType.NAND} />
            </div>
             <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 scale-75">
                <LogicGateDisplay gateType={GateType.NAND} />
            </div>
          </div>
        );
      case GateType.OR:
         return (
           <div className="w-full h-full relative">
            <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
                <Wire path="M 15% 25% C 25% 25%, 25% 15%, 35% 15%" isOn={inputA === 1} />
                <Wire path="M 15% 25% C 25% 25%, 25% 30%, 35% 30%" isOn={inputA === 1} />
                <Wire path="M 15% 75% C 25% 75%, 25% 65%, 35% 65%" isOn={inputB === 1} />
                <Wire path="M 15% 75% C 25% 75%, 25% 80%, 35% 80%" isOn={inputB === 1} />

                <Wire path="M 55% 22% C 65% 22%, 65% 40%, 70% 40%" isOn={intermediateValues.notA === 1} />
                <Wire path="M 55% 72% C 65% 72%, 65% 60%, 70% 60%" isOn={intermediateValues.notB === 1} />
                
                <Wire path="M 90% 50% L 95% 50%" isOn={output === 1} />
            </svg>
             <div className="absolute top-[22%] left-[45%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={GateType.NAND} /></div>
             <div className="absolute top-[72%] left-[45%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={GateType.NAND} /></div>
             <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 scale-75"><LogicGateDisplay gateType={GateType.NAND} /></div>
          </div>
        );
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        {targetGates.map((gate) => (
          <button
            key={gate.type}
            onClick={() => { setTargetGate(gate.type); setInputA(0); setInputB(0); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-400 ${
              targetGate === gate.type ? 'bg-red-600 text-white' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
            }`}
          >
            {gate.label}
          </button>
        ))}
      </div>
      <Workbench height="h-[400px]">
        <div className="flex justify-between items-center w-full h-full z-20">
            <div className="flex flex-col h-full justify-around w-1/5 items-center">
              <InputSwitch label="Input A" value={inputA} onChange={setInputA} />
              {!isSingleInput && <InputSwitch label="Input B" value={inputB} onChange={setInputB} />}
            </div>
            <div className="w-3/5 h-full">{renderCircuit()}</div>
            <div className="w-1/5 flex justify-center">
              <OutputLed label="Output" isOn={output === 1} />
            </div>
          </div>
      </Workbench>
      <div>
         <h3 className="text-xl font-semibold mb-2 text-gray-300">Target: {targetGate} Gate</h3>
         <p className="text-gray-400 mb-4">{description}</p>
         <TruthTable gate={{truthTable} as any} currentInputs={{a: inputA, b: inputB}} />
      </div>
    </div>
  );
};

export default NandUniversalSim;
