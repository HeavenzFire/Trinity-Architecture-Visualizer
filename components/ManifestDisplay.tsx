
import React from 'react';
import { Manifest } from '../types';

interface ManifestDisplayProps {
  manifest: Manifest;
}

const ManifestDisplay: React.FC<ManifestDisplayProps> = ({ manifest }) => {
  const formattedManifest = JSON.stringify(manifest, null, 2);

  return (
    <div className="bg-black/30 border border-cyan-700/30 rounded-lg p-4 h-64 lg:h-full flex flex-col">
      <h3 className="text-lg font-bold text-cyan-300 mb-2">UnifiedManifest.json <span className="text-xs text-gray-400">(Live Enforced)</span></h3>
      <div className="flex-grow bg-gray-900/50 p-2 rounded overflow-auto">
        <pre className="text-xs text-green-400 whitespace-pre-wrap">
            {formattedManifest.split('\n').map((line, i) => {
                if (line.includes(':')) {
                    const parts = line.split(':');
                    const key = parts[0];
                    const value = parts.slice(1).join(':');
                    let valueColor = 'text-green-400';
                     if (value.includes('true')) valueColor = 'text-teal-400 font-bold';
                     if (value.includes('false')) valueColor = 'text-red-400 font-bold';

                    return (
                        <div key={i}>
                            <span className="text-cyan-400">{key}:</span>
                            <span className={valueColor}>{value}</span>
                        </div>
                    )
                }
                return <div key={i}>{line}</div>
            })}
        </pre>
      </div>
    </div>
  );
};

export default ManifestDisplay;
