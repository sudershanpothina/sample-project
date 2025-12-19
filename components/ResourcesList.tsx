
import React, { useState } from 'react';
import { AzureResource } from '../types';
import ResourceCard from './ResourceCard';

interface ResourcesListProps {
  resources: AzureResource[];
}

const ResourcesList: React.FC<ResourcesListProps> = ({ resources }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = resources.filter(res => 
    res.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text" 
            placeholder="Filter resources by name or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm transition-all"
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shrink-0">
            <i className="fa-solid fa-filter mr-2"></i>Filter
          </button>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shrink-0">
            <i className="fa-solid fa-sort mr-2"></i>Sort By
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors shrink-0 shadow-lg shadow-blue-200">
            <i className="fa-solid fa-plus mr-2"></i>Add Resource
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.length > 0 ? (
          filtered.map(res => (
            <ResourceCard key={res.id} resource={res} />
          ))
        ) : (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400 bg-white border border-dashed border-slate-200 rounded-2xl">
            <i className="fa-solid fa-box-open text-5xl mb-4"></i>
            <p className="text-lg font-medium">No resources found matching your search</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-4 text-blue-600 font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourcesList;
