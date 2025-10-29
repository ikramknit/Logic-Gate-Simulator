import React from 'react';
import { InputValue } from '../types';

interface InputSwitchProps {
  label: string;
  value: InputValue;
  onChange: (value: InputValue) => void;
}

const InputSwitch: React.FC<InputSwitchProps> = ({ label, value, onChange }) => {
  const isActive = value === 1;

  const handleClick = () => {
    onChange(isActive ? 0 : 1);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-medium text-gray-300 tracking-wider">{label}</span>
      <div 
        className="w-16 h-20 bg-slate-600 rounded-lg shadow-inner flex items-center justify-center cursor-pointer"
        style={{background: 'linear-gradient(145deg, #475569, #64748b)'}}
        onClick={handleClick}
        aria-label={`Toggle ${label}`}
        role="switch"
        aria-checked={isActive}
      >
        <div className={`
          w-4 h-12 bg-gray-300 rounded-full shadow-md relative transition-transform duration-200 ease-in-out
          before:content-[''] before:absolute before:w-full before:h-1/2 before:top-0 before:left-0 before:bg-gray-400/50 before:rounded-t-full
        `}
        style={{ transform: isActive ? 'rotate(-30deg)' : 'rotate(30deg)' }}
        >
        </div>
      </div>
      <span className={`font-mono text-2xl font-bold ${isActive ? 'text-red-400' : 'text-gray-400'}`}>
        {value}
      </span>
    </div>
  );
};

export default InputSwitch;