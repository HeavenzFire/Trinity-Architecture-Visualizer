
import React from 'react';
import { Module, ModuleStatus } from '../types';
import { CodeIcon } from './icons/CodeIcon';
import { HeartIcon } from './icons/HeartIcon';

interface ModuleCardProps {
  module: Module;
}

const StatusIndicator: React.FC<{ status: ModuleStatus }> = ({ status }) => {
  const baseClasses = "w-3 h-3 rounded-full transition-all";
  let statusClasses = "bg-gray-600";
  let statusText = "Offline";

  switch (status) {
    case ModuleStatus.BOOTING:
      statusClasses = "bg-yellow-500 animate-pulse";
      statusText = "Booting";
      break;
    case ModuleStatus.REGISTERING:
      statusClasses = "bg-blue-500 animate-pulse";
      statusText = "Registering";
      break;
    case ModuleStatus.REINSTALLING:
      statusClasses = "bg-fuchsia-500 animate-pulse";
      statusText = "Reinstalling";
      break;
    case ModuleStatus.ACTIVE:
      statusClasses = "bg-green-500 shadow-md shadow-green-500/50";
      statusText = "Active";
      break;
    case ModuleStatus.OFFLINE:
    default:
      statusClasses = "bg-gray-600";
      statusText = "Offline";
      break;
  }

  return (
      <div className="flex items-center gap-2" title={statusText}>
          <div className={`${baseClasses} ${statusClasses}`}></div>
          <span className="text-xs text-gray-400 hidden sm:inline">{statusText}</span>
      </div>
  )
};

const ModuleCard: React.FC<ModuleCardProps> = ({ module }) => {
  const isChristosPattern = module.name === 'christos_pattern_layer';
  const icon = isChristosPattern ? <HeartIcon /> : <CodeIcon />;
  const nameColor = isChristosPattern ? 'text-pink-400' : 'text-cyan-500';

  return (
    <div className={`bg-gray-800/70 p-3 rounded-md flex justify-between items-center border border-transparent hover:border-cyan-700/50 transition-all duration-300 ${module.status === ModuleStatus.OFFLINE ? 'opacity-50' : 'opacity-100'}`}>
      <div className="flex items-center gap-3">
        {icon}
        <span className={nameColor}>{module.name}.py</span>
      </div>
      <StatusIndicator status={module.status} />
    </div>
  );
};

export default ModuleCard;
