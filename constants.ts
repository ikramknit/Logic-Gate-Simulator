
import { Gate, GateType } from './types';

export const GATES: Gate[] = [
  {
    type: GateType.AND,
    name: 'AND Gate',
    description: 'The AND gate outputs 1 only if both of its inputs are 1. Otherwise, the output is 0.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 1 },
    ],
  },
  {
    type: GateType.OR,
    name: 'OR Gate',
    description: 'The OR gate outputs 1 if at least one of its inputs is 1. It outputs 0 only if both inputs are 0.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 1 },
    ],
  },
  {
    type: GateType.NAND,
    name: 'NAND Gate',
    description: 'The NAND gate (NOT-AND) is the inverse of an AND gate. It outputs 0 only if both inputs are 1.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 1 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ],
  },
  {
    type: GateType.NOR,
    name: 'NOR Gate',
    description: 'The NOR gate (NOT-OR) is the inverse of an OR gate. It outputs 1 only if both inputs are 0.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 1 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 0 },
    ],
  },
  {
    type: GateType.XOR,
    name: 'XOR Gate',
    description: 'The XOR (Exclusive-OR) gate outputs 1 if the inputs are different. It outputs 0 if they are the same.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ],
  },
  {
    type: GateType.XNOR,
    name: 'XNOR Gate',
    description: 'The XNOR (Exclusive-NOR) gate is the inverse of an XOR gate. It outputs 1 if the inputs are the same.',
    inputs: 2,
    truthTable: [
      { a: 0, b: 0, out: 1 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 1 },
    ],
  },
  {
    type: GateType.NOT,
    name: 'NOT Gate (Inverter)',
    description: 'The NOT gate, or inverter, has one input and one output. It inverts the logic state, outputting 1 if the input is 0, and 0 if the input is 1.',
    inputs: 1,
    truthTable: [
      { a: 0, out: 1 },
      { a: 1, out: 0 },
    ],
  },
  {
    type: GateType.BUFFER,
    name: 'Buffer Gate',
    description: 'A Buffer gate has one input and one output. Its output is the same as its input. It is used to amplify a signal or introduce a delay.',
    inputs: 1,
    truthTable: [
      { a: 0, out: 0 },
      { a: 1, out: 1 },
    ],
  },
];

export const getGateByType = (type: GateType): Gate | undefined => GATES.find(g => g.type === type);
