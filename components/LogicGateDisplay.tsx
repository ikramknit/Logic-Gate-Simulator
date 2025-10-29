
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
    <div className="w-40 h-32 text-cyan-400 flex items-center justify-center">
      {getGateIcon()}
    </div>
  );
};

export default LogicGateDisplay;
