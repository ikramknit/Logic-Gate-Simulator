
import { GateType, InputValue } from '../types';

export const calculateOutput = (gateType: GateType, inputA: InputValue, inputB: InputValue): InputValue => {
  switch (gateType) {
    case GateType.AND:
      return (inputA && inputB) ? 1 : 0;
    case GateType.OR:
      return (inputA || inputB) ? 1 : 0;
    case GateType.NAND:
      return (inputA && inputB) ? 0 : 1;
    case GateType.NOR:
      return (inputA || inputB) ? 0 : 1;
    case GateType.XOR:
      return (inputA !== inputB) ? 1 : 0;
    case GateType.XNOR:
      return (inputA === inputB) ? 1 : 0;
    case GateType.NOT:
      return inputA === 0 ? 1 : 0;
    case GateType.BUFFER:
      return inputA;
    default:
      return 0;
  }
};
