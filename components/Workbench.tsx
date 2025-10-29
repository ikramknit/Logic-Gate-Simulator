import React from 'react';

interface WorkbenchProps {
  children: React.ReactNode;
  height?: string;
}

const Workbench: React.FC<WorkbenchProps> = ({ children, height = 'h-80 lg:h-96' }) => {
  return (
    <div className={`flex justify-center items-center relative bg-slate-900/50 rounded-lg p-4 overflow-hidden ${height}`}>
      {/* Background Pattern */}
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 z-0">
        <defs>
          <pattern id="smallGrid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(100, 116, 139, 0.2)" strokeWidth="0.5"/>
          </pattern>
          <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="url(#smallGrid)"/>
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(100, 116, 139, 0.4)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {children}
    </div>
  );
};

export default Workbench;
