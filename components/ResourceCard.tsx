
import React from 'react';
import { AzureResource } from '../types';
import { RESOURCE_ICONS, RESOURCE_COLORS } from '../constants';

interface ResourceCardProps {
  resource: AzureResource;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource }) => {
  const icon = RESOURCE_ICONS[resource.type] || 'fa-cube';
  const colorClass = RESOURCE_COLORS[resource.type] || 'text-slate-500 bg-slate-50';

  const statusColors = {
    Running: 'bg-green-100 text-green-700',
    Stopped: 'bg-red-100 text-red-700',
    Updating: 'bg-blue-100 text-blue-700',
    Creating: 'bg-yellow-100 text-yellow-700',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClass} transition-transform group-hover:scale-110`}>
          <i className={`fa-solid ${icon} text-xl`}></i>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[resource.status]}`}>
          {resource.status}
        </span>
      </div>
      
      <div className="space-y-1">
        <h3 className="font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors" title={resource.name}>
          {resource.name}
        </h3>
        <p className="text-xs text-slate-500 font-medium">{resource.type}</p>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <p className="text-slate-400 font-medium uppercase tracking-tighter">Location</p>
          <p className="text-slate-700 font-semibold truncate">{resource.location}</p>
        </div>
        <div>
          <p className="text-slate-400 font-medium uppercase tracking-tighter">Resource Group</p>
          <p className="text-slate-700 font-semibold truncate">{resource.resourceGroup}</p>
        </div>
      </div>

      <button className="w-full mt-4 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-600 bg-slate-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors">
        Manage Resource
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
      </button>
    </div>
  );
};

export default ResourceCard;
