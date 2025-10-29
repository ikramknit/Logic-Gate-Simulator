import React from 'react';
import { GateType } from '../types';
import { AndGateIcon, OrGateIcon, NandGateIcon, NorGateIcon, XorGateIcon, XnorGateIcon, NotGateIcon, BufferGateIcon } from './icons';

interface LogicGateDisplayProps {
  gateType: GateType;
}

const LogicGateDisplay: React.FC<LogicGateDisplayProps> = ({ gateType }) => {
  const getGateIcon = () => {
    switch (gateType) {
      case GateType.AND:
        return <AndGateIcon />;
      case GateType.OR:
        return <OrGateIcon />;
      case GateType.NAND:
        return <NandGateIcon />;
      case GateType.NOR:
        return <NorGateIcon />;
      case GateType.XOR:
        return <XorGateIcon />;
      case GateType.XNOR:
        return <XnorGateIcon />;
      case GateType.NOT:
        return <NotGateIcon />;
      case GateType.BUFFER:
        return <BufferGateIcon />;
      default:
        return null;
    }
  };

  return (
    <div className="w-48 h-32 bg-gray-900 rounded-lg border-2 border-gray-700 flex flex-col items-center justify-center shadow-lg relative">
      {/* IC Chip Notch */}
      <div className="absolute -top-1 left-4 w-6 h-2 bg-gray-800 rounded-b-md border-x-2 border-b-2 border-gray-700"></div>
      
      <div className="w-40 h-24 text-red-400 flex items-center justify-center">
        {getGateIcon()}
      </div>
      <span className="text-xs font-mono text-gray-500 absolute bottom-1 right-2">{gateType}</span>
    </div>
  );
};

export default LogicGateDisplay;