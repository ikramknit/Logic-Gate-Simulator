
export enum GateType {
  AND = 'AND',
  OR = 'OR',
  NAND = 'NAND',
  NOR = 'NOR',
  XOR = 'XOR',
  XNOR = 'XNOR',
  NOT = 'NOT',
  BUFFER = 'BUFFER',
}

export type InputValue = 0 | 1;

export interface TruthTableRow {
  a: InputValue;
  b?: InputValue;
  out: InputValue;
}

export interface Gate {
  type: GateType;
  name: string;
  description: string;
  inputs: number;
  truthTable: TruthTableRow[];
}
