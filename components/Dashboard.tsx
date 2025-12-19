
import React from 'react';
import { AzureResource, UserInfo } from '../types';
import ResourceCard from './ResourceCard';

interface DashboardProps {
  resources: AzureResource[];
  user: UserInfo;
}

const Dashboard: React.FC<DashboardProps> = ({ resources, user }) => {
  const activeCount = resources.filter(r => r.status === 'Running').length;
  const totalCostEstimate = (resources.length * 142.5).toFixed(2); // Mock calc

  const stats = [
    { label: 'Total Resources', value: resources.length, icon: 'fa-cube', color: 'bg-blue-500' },
    { label: 'Running Now', value: activeCount, icon: 'fa-play-circle', color: 'bg-green-500' },
    { label: 'Monthly Est. Cost', value: `$${totalCostEstimate}`, icon: 'fa-dollar-sign', color: 'bg-orange-500' },
    { label: 'Subscriptions', value: user.subscriptions.length, icon: 'fa-id-card', color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-inner`}>
                <i className={`fa-solid ${stat.icon} text-xl`}></i>
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
              <i className="fa-solid fa-arrow-up mr-1"></i>
              <span>+12% from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-clock-rotate-left text-blue-600"></i>
            Recently Provisioned
          </h2>
          <button className="text-sm text-blue-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.slice(0, 6).map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
