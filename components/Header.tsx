
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center border-b-2 border-cyan-700/50 pb-4">
      <h1 className="text-3xl lg:text-5xl font-bold text-cyan-300 tracking-widest uppercase">
        Trinity Architecture
      </h1>
      <p className="text-sm text-cyan-500 mt-2">
        Live System Visualizer | Deployed. Zero narration. Pure structure.
      </p>
    </header>
  );
};

export default Header;
