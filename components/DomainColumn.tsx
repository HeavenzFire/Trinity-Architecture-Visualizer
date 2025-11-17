import React from 'react';
import { Module } from '../types';
import ModuleCard from './ModuleCard';

interface DomainColumnProps {
  title: string;
  modules: Module[];
  icon: React.ReactNode;
  color: 'teal' | 'cyan' | 'purple' | 'lime';
}

const colorClasses = {
    teal: {
        border: 'border-teal-500/50',
        shadow: 'shadow-teal-500/20',
        text: 'text-teal-300',
    },
    cyan: {
        border: 'border-cyan-500/50',
        shadow: 'shadow-cyan-500/20',
        text: 'text-cyan-300',
    },
    purple: {
        border: 'border-purple-500/50',
        shadow: 'shadow-purple-500/20',
        text: 'text-purple-300',
    },
    lime: {
        border: 'border-lime-500/50',
        shadow: 'shadow-lime-500/20',
        text: 'text-lime-300',
    }
}


const DomainColumn: React.FC<DomainColumnProps> = ({ title, modules, icon, color }) => {
  const colors = colorClasses[color];
  return (
    <div className={`z-10 bg-gray-900/50 backdrop-blur-sm border ${colors.border} rounded-lg shadow-lg ${colors.shadow} p-4 flex flex-col`}>
      <h2 className={`text-2xl font-bold ${colors.text} mb-4 flex items-center gap-3`}>
        {icon}
        {title}
      </h2>
      <div className="space-y-2">
        {modules.map(module => (
          <ModuleCard key={module.name} module={module} />
        ))}
      </div>
    </div>
  );
};

export default DomainColumn;