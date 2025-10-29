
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
    <div className="flex flex-col items-center gap-2">
      <span className="text-sm font-medium text-gray-400">{label}</span>
      <button
        onClick={handleClick}
        className="w-20 h-10 rounded-full p-1 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500"
        style={{ background: isActive ? '#06B6D4' : '#374151' }}
      >
        <div
          className="bg-white w-8 h-8 rounded-full shadow-md transform transition-transform duration-300 ease-in-out"
          style={{ transform: isActive ? 'translateX(40px)' : 'translateX(0px)' }}
        ></div>
      </button>
      <span className={`font-mono text-xl font-bold ${isActive ? 'text-cyan-400' : 'text-gray-500'}`}>
        {value}
      </span>
    </div>
  );
};

export default InputSwitch;
