
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import ResourcesList from './components/ResourcesList';
import DocAssistant from './components/DocAssistant';
import DeploymentStatusView from './components/DeploymentStatusView';
import { ViewMode, UserInfo, AzureResource } from './types';
import { MOCK_USER, MOCK_RESOURCES } from './constants';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Dashboard);
  const [user] = useState<UserInfo>(MOCK_USER);
  const [resources, setResources] = useState<AzureResource[]>(MOCK_RESOURCES);

  const handleAddResource = (newRes: AzureResource) => {
    setResources(prev => [newRes, ...prev]);
  };

  const getPageTitle = (mode: ViewMode) => {
    switch (mode) {
      case ViewMode.Dashboard: return 'Overview';
      case ViewMode.Chat: return 'Mentor Chat';
      case ViewMode.Deployments: return 'Deployment Center';
      case ViewMode.Documentation: return 'Documentation Assistant';
      case ViewMode.Resources: return 'All Resources';
      default: return 'Portal';
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-900 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={viewMode} 
        setView={setViewMode} 
        user={user} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b bg-white flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg text-white ${
              viewMode === ViewMode.Documentation ? 'bg-indigo-600' : 
              viewMode === ViewMode.Deployments ? 'bg-blue-700' : 'bg-blue-600'
            }`}>
              <i className={`fa-solid ${
                viewMode === ViewMode.Documentation ? 'fa-book-open' : 
                viewMode === ViewMode.Deployments ? 'fa-rocket' : 'fa-cloud'
              }`}></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              {getPageTitle(viewMode)}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-500">Subscription</span>
              <span className="text-sm font-medium">{user.subscriptions[0]}</span>
            </div>
            <div className="w-px h-8 bg-slate-200"></div>
            <button className="relative p-2 text-slate-500 hover:text-blue-600 transition-colors">
              <i className="fa-regular fa-bell text-xl"></i>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <img src={user.avatar} alt="User" className="w-9 h-9 rounded-full border border-slate-200 shadow-sm" />
          </div>
        </header>

        {/* Content Render */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto h-full">
            {viewMode === ViewMode.Dashboard && (
              <Dashboard resources={resources} user={user} />
            )}
            {viewMode === ViewMode.Chat && (
              <ChatInterface onProvision={handleAddResource} />
            )}
            {viewMode === ViewMode.Deployments && (
              <DeploymentStatusView resources={resources} />
            )}
            {viewMode === ViewMode.Documentation && (
              <DocAssistant />
            )}
            {viewMode === ViewMode.Resources && (
              <ResourcesList resources={resources} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
