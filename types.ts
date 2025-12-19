
export type ResourceType = 'VM' | 'SQL' | 'Storage' | 'AppService' | 'VNet' | 'CosmosDB' | 'AKS';

export interface AKSDeployment {
  id: string;
  name: string;
  namespace: string;
  replicas: { ready: number; total: number };
  status: 'Healthy' | 'Scaling' | 'Failing' | 'Degraded' | 'Pending';
  image: string;
  cpuUsage: string;
  memUsage: string;
  lastUpdated?: string;
}

export interface AzureResource {
  id: string;
  name: string;
  type: ResourceType;
  location: string;
  status: 'Running' | 'Stopped' | 'Updating' | 'Creating';
  subscription: string;
  resourceGroup: string;
  createdAt: string;
  // Optional AKS specific metadata
  aksMetadata?: {
    version: string;
    nodeCount: number;
    deployments: AKSDeployment[];
  };
}

export interface UserInfo {
  name: string;
  email: string;
  role: string;
  avatar: string;
  subscriptions: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  status?: 'pending' | 'provisioning' | 'completed';
}

export enum ViewMode {
  Dashboard = 'dashboard',
  Chat = 'chat',
  Resources = 'resources',
  Documentation = 'documentation',
  Deployments = 'deployments'
}
