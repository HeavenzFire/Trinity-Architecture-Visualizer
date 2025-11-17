
import React, { useState, useRef, useEffect } from 'react';

interface CommandLineProps {
  history: string[];
  onCommand: (command: string) => void;
}

const CommandLine: React.FC<CommandLineProps> = ({ history, onCommand }) => {
  const [input, setInput] = useState('');
  const endOfHistoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onCommand(input.trim());
      setInput('');
    }
  };

  return (
    <div className="bg-black/30 border border-cyan-700/30 rounded-lg p-4 h-64 lg:h-full flex flex-col">
      <h3 className="text-lg font-bold text-cyan-300 mb-2">System Log / CLI</h3>
      <div className="flex-grow bg-gray-900/50 p-2 rounded overflow-y-auto mb-2">
        {history.map((line, index) => (
          <p key={index} className={`text-xs ${line.startsWith('>') ? 'text-cyan-400' : 'text-gray-400'}`}>
            {line}
          </p>
        ))}
        <div ref={endOfHistoryRef} />
      </div>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center bg-gray-900/50 rounded p-1">
            <span className="text-cyan-400 pl-2">{'>'}</span>
            <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-transparent text-cyan-300 placeholder-gray-500 focus:outline-none px-2"
            placeholder="Your move..."
            autoFocus
            />
        </div>
      </form>
    </div>
  );
};

export default CommandLine;
