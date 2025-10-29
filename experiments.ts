import { Experiment } from './types';
import BasicGatesSim from './components/experiments/BasicGatesSim';
import NandUniversalSim from './components/experiments/NandUniversalSim';
import DeMorgansSim from './components/experiments/DeMorgansSim';
import ComingSoon from './components/experiments/ComingSoon';

export const EXPERIMENTS: Experiment[] = [
  {
    id: 1,
    title: 'Verify Logic Gate Behavior',
    description: 'Verify the truth tables of AND, OR, NAND, NOR, XOR, XNOR, NOT (Invert), and Buffer gates.',
    component: BasicGatesSim,
  },
  {
    id: 2,
    title: 'NAND as a Universal Gate',
    description: 'Study and verify how to construct AND, OR, and NOT gates using only NAND gates.',
    component: NandUniversalSim,
  },
  {
    id: 3,
    title: "De Morgan's Theorem",
    description: 'Verify the two theorems of De Morgan for 2 variables.',
    component: DeMorgansSim,
  },
  {
    id: 4,
    title: 'S-R Flip-Flop',
    description: 'Design and test of an S-R flip-flop using NAND/NOR gates.',
    component: ComingSoon,
  },
  {
    id: 5,
    title: 'BCD to Excess-3 Code Converter',
    description: 'Convert BCD (Binary-Coded Decimal) to Excess-3 code using NAND gates.',
    component: ComingSoon,
  },
  {
    id: 6,
    title: 'Binary to Grey Code Converter',
    description: 'Design a circuit to convert a 4-bit binary number to its Grey code equivalent.',
    component: ComingSoon,
  },
  {
    id: 7,
    title: 'J-K Flip-Flop',
    description: 'Verification of the truth table of a J-K Flip-Flop using NAND/NOR gates.',
    component: ComingSoon,
  },
  {
    id: 8,
    title: 'Decoder and Encoder',
    description: 'Realize Decoder (2-to-4 line) and Encoder (4-to-2 line) circuits using basic gates.',
    component: ComingSoon,
  },
  {
    id: 9,
    title: '4:1 Multiplexer (MUX)',
    description: 'Design and implement a 4:1 Multiplexer (MUX) using logic gates.',
    component: ComingSoon,
  },
  {
    id: 10,
    title: '4-Bit Parallel Adder',
    description: 'Implementation of a 4-Bit Parallel Adder using a simulated 7483 IC.',
    component: ComingSoon,
  },
  {
    id: 11,
    title: 'Half and Full Adder',
    description: 'Design and verify the operation of half adder and full adder circuits.',
    component: ComingSoon,
  },
  {
    id: 12,
    title: 'Half Subtractor',
    description: 'Design and verify the operation of a half subtractor circuit.',
    component: ComingSoon,
  },
  {
    id: 13,
    title: '4-Bit Shift Register',
    description: 'Design and implement a 4-bit Serial-In, Parallel-Out (SIPO) shift register using D Flip-Flops.',
    component: ComingSoon,
  },
  {
    id: 14,
    title: 'Boolean Function Implementation',
    description: 'Implement a given Boolean function using logic gates in both Sum of Products (SOP) and Product of Sums (POS) forms.',
    component: ComingSoon,
  },
  {
    id: 15,
    title: '4-Bit Synchronous Counter',
    description: 'Design and implement a 4-bit synchronous counter using J-K Flip-Flops.',
    component: ComingSoon,
  },
  {
    id: 16,
    title: '4-Bit Asynchronous Counter',
    description: 'Design and verify a 4-bit asynchronous (ripple) counter using J-K Flip-Flops.',
    component: ComingSoon,
  },
];
