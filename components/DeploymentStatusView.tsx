
import React from 'react';
import { AzureResource, AKSDeployment } from '../types';

interface DeploymentStatusViewProps {
  resources: AzureResource[];
}

const DeploymentStatusView: React.FC<DeploymentStatusViewProps> = ({ resources }) => {
  // Aggregate all deployments from all resources (currently focusing on AKS clusters)
  const clusters = resources.filter(r => r.type === 'AKS');
  const allDeployments = clusters.flatMap(c => c.aksMetadata?.deployments || []);
  
  const getStatusConfig = (status: AKSDeployment['status']) => {
    switch (status) {
      case 'Healthy':
        return { color: 'text-emerald-600', icon: 'fa-check-circle', bg: 'bg-emerald-50', progress: 'bg-emerald-500', shadow: 'shadow-emerald-100' };
      case 'Scaling':
        return { color: 'text-blue-600', icon: 'fa-arrows-rotate fa-spin', bg: 'bg-blue-50', progress: 'bg-blue-500', shadow: 'shadow-blue-100' };
      case 'Failing':
        return { color: 'text-rose-600', icon: 'fa-circle-xmark', bg: 'bg-rose-50', progress: 'bg-rose-500', shadow: 'shadow-rose-100' };
      case 'Degraded':
        return { color: 'text-amber-600', icon: 'fa-triangle-exclamation', bg: 'bg-amber-50', progress: 'bg-amber-500', shadow: 'shadow-amber-100' };
      case 'Pending':
        return { color: 'text-slate-500', icon: 'fa-clock', bg: 'bg-slate-50', progress: 'bg-slate-300', shadow: 'shadow-slate-100' };
      default:
        return { color: 'text-slate-400', icon: 'fa-circle-question', bg: 'bg-slate-50', progress: 'bg-slate-200', shadow: 'shadow-slate-100' };
    }
  };

  const totals = {
    healthy: allDeployments.filter(d => d.status === 'Healthy').length,
    warning: allDeployments.filter(d => ['Degraded', 'Scaling'].includes(d.status)).length,
    critical: allDeployments.filter(d => d.status === 'Failing').length,
    pending: allDeployments.filter(d => d.status === 'Pending').length,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Application Deployments</h2>
          <p className="text-slate-500 text-base mt-1">Global health monitoring across all production and development clusters.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Sync</p>
            <p className="text-xs font-bold text-slate-700">Just now</p>
          </div>
          <button className="bg-white border border-slate-200 text-slate-700 p-2.5 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
            <i className="fa-solid fa-arrows-rotate"></i>
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-200 transition-all flex items-center gap-2">
            <i className="fa-solid fa-plus"></i> New Deployment
          </button>
        </div>
      </div>

      {/* Global Status Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-emerald-200">
            <i className="fa-solid fa-check-double"></i>
          </div>
          <div>
            <p className="text-emerald-700 font-bold text-2xl leading-none">{totals.healthy}</p>
            <p className="text-emerald-600/70 text-xs font-semibold uppercase tracking-wider mt-1">Healthy Apps</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-100 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-amber-200">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <div>
            <p className="text-amber-700 font-bold text-2xl leading-none">{totals.warning}</p>
            <p className="text-amber-600/70 text-xs font-semibold uppercase tracking-wider mt-1">Active Warnings</p>
          </div>
        </div>
        <div className="bg-rose-50 border border-rose-100 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-500 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-rose-200">
            <i className="fa-solid fa-bug"></i>
          </div>
          <div>
            <p className="text-rose-700 font-bold text-2xl leading-none">{totals.critical}</p>
            <p className="text-rose-600/70 text-xs font-semibold uppercase tracking-wider mt-1">Critical Issues</p>
          </div>
        </div>
        <div className="bg-slate-100 border border-slate-200 p-5 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-500 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-slate-200">
            <i className="fa-solid fa-hourglass-half"></i>
          </div>
          <div>
            <p className="text-slate-700 font-bold text-2xl leading-none">{totals.pending}</p>
            <p className="text-slate-600/70 text-xs font-semibold uppercase tracking-wider mt-1">Deploying Now</p>
          </div>
        </div>
      </div>

      {/* Deployments Grouped by Cluster */}
      <div className="space-y-10">
        {clusters.map(cluster => (
          <div key={cluster.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Cluster Header as App Container */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
                  <i className="fa-solid fa-network-wired text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Cluster: {cluster.name}</h3>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    <span>{cluster.location}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span>v{cluster.aksMetadata?.version}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="text-indigo-600">{cluster.aksMetadata?.deployments.length} Active Deployments</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors px-3 py-1.5 rounded-lg border border-slate-200 bg-white">
                  Cluster Metrics
                </button>
                <button className="text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors px-3 py-1.5 rounded-lg border border-blue-100 bg-blue-50">
                  Manage Apps
                </button>
              </div>
            </div>

            {/* Application List */}
            <div className="divide-y divide-slate-100">
              {cluster.aksMetadata?.deployments.map(app => {
                const config = getStatusConfig(app.status);
                const progress = (app.replicas.ready / app.replicas.total) * 100 || 0;
                
                return (
                  <div key={app.id} className="p-6 hover:bg-slate-50/50 transition-all group">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                      {/* Name and Meta */}
                      <div className="lg:w-1/4">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${config.progress} animate-pulse`}></div>
                          <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{app.name}</h4>
                        </div>
                        <p className="text-[10px] font-mono text-slate-400 mt-1 truncate">{app.image}</p>
                        <div className="mt-2 flex gap-1.5">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold rounded uppercase">{app.namespace}</span>
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[9px] font-bold rounded uppercase">K8S</span>
                        </div>
                      </div>

                      {/* Health Indicator */}
                      <div className="lg:w-1/4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-500">Replica Health</span>
                          <span className="text-xs font-bold text-slate-700">{app.replicas.ready}/{app.replicas.total}</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                          <div 
                            className={`h-full transition-all duration-1000 ${config.progress} ${config.shadow} shadow-sm`}
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 font-medium">Last release updated {app.lastUpdated}</p>
                      </div>

                      {/* Status Tag */}
                      <div className="lg:w-1/5 flex items-center">
                        <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${config.bg} ${config.color} border border-current opacity-80 text-xs font-bold`}>
                          <i className={`fa-solid ${config.icon}`}></i>
                          {app.status}
                        </div>
                      </div>

                      {/* Resource Stats */}
                      <div className="lg:w-1/6 flex items-center gap-6">
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">CPU Load</p>
                          <p className="text-sm font-bold text-slate-700">{app.cpuUsage}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Memory</p>
                          <p className="text-sm font-bold text-slate-700">{app.memUsage}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="lg:flex-1 flex justify-end items-center gap-2">
                        <button className="w-9 h-9 flex items-center justify-center bg-white border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 rounded-xl transition-all">
                          <i className="fa-solid fa-terminal text-xs"></i>
                        </button>
                        <button className="w-9 h-9 flex items-center justify-center bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 rounded-xl transition-all">
                          <i className="fa-solid fa-rotate-right text-xs"></i>
                        </button>
                        <button className="h-9 px-4 flex items-center justify-center bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all">
                          Manage
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-slate-50/50 px-6 py-3 border-t border-slate-100">
              <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest flex items-center gap-2">
                Show inactive and completed jobs <i className="fa-solid fa-chevron-down text-[8px]"></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeploymentStatusView;
