
import React from 'react';

const commonProps = {
  className: "w-full h-full",
  stroke: "currentColor",
  strokeWidth: "5",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 160 100"
};

export const AndGateIcon = () => (
  <svg {...commonProps}><path d="M 30 20 L 70 20 V 80 L 30 80 M 70 50 A 30 30 0 0 1 70 50 Z A 30 30 0 1 1 70 50 Z M 100 50 L 130 50 M 5 30 L 30 30 M 5 70 L 30 70" /></svg>
);

export const OrGateIcon = () => (
  <svg {...commonProps}><path d="M 30 20 Q 50 50 30 80 M 30 20 C 70 20, 100 30, 110 50 C 100 70, 70 80, 30 80 M 110 50 L 140 50 M 15 30 L 40 30 M 15 70 L 40 70" /></svg>
);

export const NandGateIcon = () => (
  <svg {...commonProps}><path d="M 30 20 L 70 20 V 80 L 30 80 M 70 50 A 30 30 0 0 1 70 50 Z A 30 30 0 1 1 70 50 Z M 106 50 L 130 50 M 5 30 L 30 30 M 5 70 L 30 70" /><circle cx="106" cy="50" r="6" fill="currentColor" stroke="none" /><circle cx="106" cy="50" r="6" /></svg>
);

export const NorGateIcon = () => (
  <svg {...commonProps}><path d="M 30 20 Q 50 50 30 80 M 30 20 C 70 20, 100 30, 110 50 C 100 70, 70 80, 30 80 M 116 50 L 140 50 M 15 30 L 40 30 M 15 70 L 40 70" /><circle cx="116" cy="50" r="6" fill="currentColor" stroke="none"/><circle cx="116"cy="50"r="6"/></svg>
);

export const XorGateIcon = () => (
  <svg {...commonProps}><path d="M 25 20 Q 45 50 25 80 M 30 20 Q 50 50 30 80 M 30 20 C 70 20, 100 30, 110 50 C 100 70, 70 80, 30 80 M 110 50 L 140 50 M 15 30 L 35 30 M 15 70 L 35 70" /></svg>
);

export const XnorGateIcon = () => (
  <svg {...commonProps}><path d="M 25 20 Q 45 50 25 80 M 30 20 Q 50 50 30 80 M 30 20 C 70 20, 100 30, 110 50 C 100 70, 70 80, 30 80 M 116 50 L 140 50 M 15 30 L 35 30 M 15 70 L 35 70" /><circle cx="116" cy="50" r="6" fill="currentColor" stroke="none" /><circle cx="116" cy="50" r="6" /></svg>
);

export const NotGateIcon = () => (
  <svg {...commonProps}><path d="M 40 20 L 100 50 L 40 80 Z M 106 50 L 130 50 M 15 50 L 40 50" /><circle cx="106" cy="50" r="6" fill="currentColor" stroke="none" /><circle cx="106" cy="50" r="6" /></svg>
);

export const BufferGateIcon = () => (
  <svg {...commonProps}><path d="M 40 20 L 100 50 L 40 80 Z M 100 50 L 130 50 M 15 50 L 40 50" /></svg>
);
