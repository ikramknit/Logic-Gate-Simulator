import React from 'react';

interface WireProps {
  path: string;
  isOn: boolean;
}

const Wire: React.FC<WireProps> = ({ path, isOn }) => {
  const wireOnColor = 'stroke-red-500';
  const wireOffColor = 'stroke-slate-600';

  return (
     <path 
        d={path}
        className={`transition-all duration-200 ${isOn ? wireOnColor : wireOffColor}`}
        strokeWidth="4" 
        fill="none" 
        strokeLinecap="round"
      />
  );
};

export default Wire;