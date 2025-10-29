import React, { useState, useMemo } from 'react';
import ExperimentSelector from './components/ExperimentSelector';
import { EXPERIMENTS } from './experiments';

const App: React.FC = () => {
  const [selectedExperimentId, setSelectedExperimentId] = useState<number>(1);

  const currentExperiment = useMemo(
    () => EXPERIMENTS.find(e => e.id === selectedExperimentId)!,
    [selectedExperimentId]
  );

  return (
    <div className="bg-slate-900 text-gray-200 min-h-screen font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-7xl mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-red-400 tracking-wider">
          Digital Logic Lab
        </h1>
        <p className="text-lg text-gray-400 mt-2">
          An interactive simulator for digital electronics practicals
        </p>
      </header>
      
      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-1/3 xl:w-1/4">
          <ExperimentSelector
            experiments={EXPERIMENTS}
            selectedExperimentId={selectedExperimentId}
            onSelect={setSelectedExperimentId}
          />
        </aside>

        <div className="flex-1">
          <main className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl shadow-red-500/10 min-h-[600px]">
            <h2 className="text-2xl font-semibold mb-1 text-red-400">
              Experiment {currentExperiment.id}: {currentExperiment.title}
            </h2>
            <p className="text-gray-400 mb-6 border-b-2 border-slate-700 pb-4">{currentExperiment.description}</p>
            <currentExperiment.component />
          </main>
        </div>
      </main>
      <footer className="w-full max-w-7xl mt-8 text-center text-gray-500">
        <p>Built for the modern digital lab</p>
      </footer>
    </div>
  );
};

export default App;