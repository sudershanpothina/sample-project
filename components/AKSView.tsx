
import React from 'react';
import { AzureResource, AKSDeployment } from '../types';

interface AKSViewProps {
  resources: AzureResource[];
}

const AKSView: React.FC<AKSViewProps> = ({ resources }) => {
  const clusters = resources.filter(r => r.type === 'AKS');

  const getStatusConfig = (status: AKSDeployment['status']) => {
    switch (status) {
      case 'Healthy':
        return { color: 'text-emerald-600', icon: 'fa-check-circle', bg: 'bg-emerald-50', progress: 'bg-emerald-500' };
      case 'Scaling':
        return { color: 'text-blue-600', icon: 'fa-arrows-rotate fa-spin', bg: 'bg-blue-50', progress: 'bg-blue-500' };
      case 'Failing':
        return { color: 'text-rose-600', icon: 'fa-circle-xmark', bg: 'bg-rose-50', progress: 'bg-rose-500' };
      case 'Degraded':
        return { color: 'text-amber-600', icon: 'fa-triangle-exclamation', bg: 'bg-amber-50', progress: 'bg-amber-500' };
      case 'Pending':
        return { color: 'text-slate-500', icon: 'fa-clock', bg: 'bg-slate-50', progress: 'bg-slate-300' };
      default:
        return { color: 'text-slate-400', icon: 'fa-circle-question', bg: 'bg-slate-50', progress: 'bg-slate-200' };
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Kubernetes Service</h2>
          <p className="text-slate-500 text-sm">Monitor managed clusters, nodes, and automated application deployments.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all flex items-center gap-2">
            <i className="fa-solid fa-arrows-rotate"></i> Refresh
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition-all">
            <i className="fa-solid fa-plus mr-2"></i>Create Cluster
          </button>
        </div>
      </div>

      {clusters.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
          <i className="fa-solid fa-dharmachakra text-5xl text-slate-200 mb-4"></i>
          <p className="text-slate-500 font-medium">No AKS clusters found in your subscriptions.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {clusters.map(cluster => {
            const deployments = cluster.aksMetadata?.deployments || [];
            const healthyCount = deployments.filter(d => d.status === 'Healthy').length;
            const issueCount = deployments.filter(d => ['Failing', 'Degraded'].includes(d.status)).length;
            const pendingCount = deployments.filter(d => ['Pending', 'Scaling'].includes(d.status)).length;

            return (
              <div key={cluster.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
                {/* Cluster Header */}
                <div className="bg-slate-50 p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-xl shadow-lg transition-transform hover:rotate-45">
                      <i className="fa-solid fa-dharmachakra"></i>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-slate-800">{cluster.name}</h3>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[9px] font-bold rounded uppercase">Production</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs font-medium text-slate-500 mt-1">
                        <span className="flex items-center gap-1">
                          <i className="fa-solid fa-code-branch"></i> v{cluster.aksMetadata?.version}
                        </span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center gap-1">
                          <i className="fa-solid fa-server"></i> {cluster.aksMetadata?.nodeCount} Nodes
                        </span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="flex items-center gap-1">
                          <i className="fa-solid fa-location-dot"></i> {cluster.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2 mr-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
                          <i className="fa-solid fa-user text-[8px]"></i>
                        </div>
                      ))}
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                      {cluster.status}
                    </span>
                    <button className="text-slate-400 hover:text-indigo-600 transition-colors p-2 bg-white border border-slate-200 rounded-lg">
                      <i className="fa-solid fa-external-link text-xs"></i>
                    </button>
                  </div>
                </div>

                {/* Workloads Section */}
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                    <div>
                      <h4 className="font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wide">
                        <i className="fa-solid fa-cubes text-indigo-500"></i>
                        Workload Deployments
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">Real-time status of application pods and replica sets</p>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                      <span className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
                        <i className="fa-solid fa-circle text-[6px]"></i> {healthyCount} Healthy
                      </span>
                      <span className="w-px h-3 bg-slate-200"></span>
                      <span className="flex items-center gap-1.5 text-rose-600 font-bold text-xs">
                        <i className="fa-solid fa-circle text-[6px]"></i> {issueCount} Issues
                      </span>
                      <span className="w-px h-3 bg-slate-200"></span>
                      <span className="flex items-center gap-1.5 text-slate-500 font-bold text-xs">
                        <i className="fa-solid fa-circle text-[6px]"></i> {pendingCount} Pending
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter border-b border-slate-100">
                          <th className="pb-3 px-2">Deployment</th>
                          <th className="pb-3 px-2">Namespace</th>
                          <th className="pb-3 px-2">Replica Health</th>
                          <th className="pb-3 px-2">Status</th>
                          <th className="pb-3 px-2">Resource Usage</th>
                          <th className="pb-3 px-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {deployments.map((app) => {
                          const config = getStatusConfig(app.status);
                          const progressPercent = (app.replicas.ready / app.replicas.total) * 100 || 0;
                          
                          return (
                            <tr key={app.id} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="py-4 px-2">
                                <div className="flex flex-col">
                                  <span className="text-sm font-bold text-slate-800">{app.name}</span>
                                  <span className="text-[10px] text-slate-400 truncate max-w-[150px] font-mono">{app.image}</span>
                                </div>
                              </td>
                              <td className="py-4 px-2">
                                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md border border-indigo-100/50">
                                  {app.namespace}
                                </span>
                              </td>
                              <td className="py-4 px-2">
                                <div className="flex flex-col gap-1.5">
                                  <div className="flex items-center justify-between mb-0.5">
                                    <span className="text-[10px] font-bold text-slate-500">{app.replicas.ready}/{app.replicas.total} Pods</span>
                                    <span className="text-[10px] text-slate-400">{app.lastUpdated}</span>
                                  </div>
                                  <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full rounded-full transition-all duration-1000 ${config.progress}`} 
                                      style={{ width: `${progressPercent}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-2">
                                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.bg} ${config.color} text-[11px] font-bold border border-current opacity-80`}>
                                  <i className={`fa-solid ${config.icon}`}></i>
                                  {app.status}
                                </div>
                              </td>
                              <td className="py-4 px-2">
                                <div className="flex flex-col gap-1 text-[10px]">
                                  <div className="flex items-center justify-between w-24">
                                    <span className="text-slate-400">CPU</span>
                                    <span className="text-slate-700 font-bold">{app.cpuUsage}</span>
                                  </div>
                                  <div className="flex items-center justify-between w-24">
                                    <span className="text-slate-400">RAM</span>
                                    <span className="text-slate-700 font-bold">{app.memUsage}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-2 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                  <button className="p-2 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors" title="Scale">
                                    <i className="fa-solid fa-up-right-and-down-left-from-center text-xs"></i>
                                  </button>
                                  <button className="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors" title="Restart">
                                    <i className="fa-solid fa-rotate-right text-xs"></i>
                                  </button>
                                  <button className="p-2 hover:bg-slate-100 text-slate-400 hover:text-slate-900 rounded-lg transition-colors" title="YAML">
                                    <i className="fa-solid fa-code text-xs"></i>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-slate-50/50 p-4 border-t border-slate-100 flex items-center justify-center">
                  <button className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-widest flex items-center gap-2">
                    Show All Workloads <i className="fa-solid fa-chevron-down text-[9px]"></i>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AKSView;
