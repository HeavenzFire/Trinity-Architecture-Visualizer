import React from 'react';

interface ObjectiveFunctionDisplayProps {
  objective: string;
}

const ObjectiveFunctionDisplay: React.FC<ObjectiveFunctionDisplayProps> = ({ objective }) => {
  return (
    <div className="my-4 p-4 border-2 border-amber-400/50 bg-black/30 rounded-lg text-center shadow-lg shadow-amber-500/20 animate-fade-in">
      <h3 className="text-sm uppercase tracking-widest text-amber-300">Unified Objective Function</h3>
      <p className="text-xl lg:text-2xl font-bold text-amber-200 mt-1">
        {objective}
      </p>
    </div>
  );
};

export default ObjectiveFunctionDisplay;