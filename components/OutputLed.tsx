
import React from 'react';

interface OutputLedProps {
  label: string;
  isOn: boolean;
}

const OutputLed: React.FC<OutputLedProps> = ({ label, isOn }) => {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-medium text-gray-400">{label}</span>
      <div className="relative w-16 h-16">
        <div 
          className={`absolute inset-0 rounded-full transition-all duration-300 ${isOn ? 'bg-cyan-400' : 'bg-gray-600'}`}
        />
        {isOn && (
          <div 
            className="absolute inset-0 rounded-full bg-cyan-300 animate-pulse"
            style={{ animationDuration: '1.5s' }}
          />
        )}
         <div 
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full ${isOn ? 'bg-cyan-200/50' : 'bg-gray-500/50'}`}
        />
      </div>
       <span className={`font-mono text-xl font-bold ${isOn ? 'text-cyan-400' : 'text-gray-500'}`}>
        {isOn ? 1 : 0}
      </span>
    </div>
  );
};

export default OutputLed;
