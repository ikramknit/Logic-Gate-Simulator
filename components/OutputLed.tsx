import React from 'react';

interface OutputLedProps {
  label: string;
  isOn: boolean;
}

const OutputLed: React.FC<OutputLedProps> = ({ label, isOn }) => {
  const ledColor = '239, 68, 68'; // red-500

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-medium text-gray-300 tracking-wider">{label}</span>
      <div className="relative w-20 h-20">
        <div 
          className="w-full h-full rounded-full bg-slate-600 shadow-inner"
          style={{background: 'linear-gradient(145deg, #475569, #64748b)'}}
        />
        <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full transition-all duration-300`}
          style={{
            background: isOn ? `radial-gradient(circle, rgba(${ledColor}, 1) 0%, rgba(${ledColor}, 0.7) 50%, rgba(${ledColor}, 0.4) 100%)` : '#334155',
            boxShadow: isOn ? `0 0 25px 5px rgba(${ledColor}, 0.5), inset 0 0 5px rgba(255,255,255,0.5)` : 'inset 0 0 5px rgba(0,0,0,0.5)',
          }}
        />
      </div>
       <span className={`font-mono text-2xl font-bold ${isOn ? 'text-red-400' : 'text-gray-400'}`}>
        {isOn ? 1 : 0}
      </span>
    </div>
  );
};

export default OutputLed;