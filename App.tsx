
import React, { useState, useMemo } from 'react';
import { GateType, InputValue } from './types';
import { GATES, getGateByType } from './constants';
import { calculateOutput } from './services/logicService';
import GateSelector from './components/GateSelector';
import SimulationArea from './components/SimulationArea';
import TruthTable from './components/TruthTable';

const App: React.FC = () => {
  const [selectedGateType, setSelectedGateType] = useState<GateType>(GateType.AND);
  const [inputA, setInputA] = useState<InputValue>(0);
  const [inputB, setInputB] = useState<InputValue>(0);

  const selectedGate = useMemo(() => getGateByType(selectedGateType), [selectedGateType]);

  const output = useMemo(() => {
    if (!selectedGate) return 0;
    return calculateOutput(selectedGate.type, inputA, inputB);
  }, [selectedGate, inputA, inputB]);

  if (!selectedGate) {
    return <div className="text-red-500">Error: Gate not found</div>;
  }

  const handleGateSelect = (gateType: GateType) => {
    setSelectedGateType(gateType);
    // Reset inputs when changing gate to avoid confusion
    setInputA(0);
    setInputB(0);
  };

  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-7xl mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-wider">
          Logic Gate Simulator
        </h1>
        <p className="text-lg text-gray-400 mt-2">
          Verify the behavior of digital logic gates
        </p>
      </header>
      
      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/4">
          <GateSelector 
            gates={GATES} 
            selectedGateType={selectedGateType} 
            onSelect={handleGateSelect} 
          />
        </aside>

        <div className="flex-1 flex flex-col gap-8">
          <section className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-2xl shadow-cyan-500/10">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400 border-b-2 border-gray-700 pb-2">
              Simulation Workbench
            </h2>
            <SimulationArea
              gate={selectedGate}
              inputA={inputA}
              inputB={inputB}
              output={output}
              onInputAChange={setInputA}
              onInputBChange={setInputB}
            />
          </section>

          <section className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-2xl shadow-cyan-500/10">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400 border-b-2 border-gray-700 pb-2">
              Details
            </h2>
            <p className="text-gray-400 mb-6">{selectedGate.description}</p>
            <TruthTable gate={selectedGate} currentInputs={{a: inputA, b: inputB}} />
          </section>
        </div>
      </main>
      <footer className="w-full max-w-7xl mt-8 text-center text-gray-500">
        <p>Built with React, TypeScript, and Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;
