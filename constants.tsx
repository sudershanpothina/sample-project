
import { AzureResource, UserInfo, ResourceType, AKSDeployment } from './types';

export const MOCK_USER: UserInfo = {
  name: 'Alex Cloud',
  email: 'alex.cloud@enterprise.com',
  role: 'Senior Solutions Architect',
  avatar: 'https://picsum.photos/seed/alex/150/150',
  subscriptions: ['Pay-As-You-Go', 'Enterprise Dev/Test', 'Production-L1']
};

const MOCK_AKS_APPS: AKSDeployment[] = [
  {
    id: 'dep-1',
    name: 'order-processor',
    namespace: 'e-commerce',
    replicas: { ready: 3, total: 3 },
    status: 'Healthy',
    image: 'mcr.microsoft.com/orders:v1.2',
    cpuUsage: '120m',
    memUsage: '256Mi',
    lastUpdated: '2 mins ago'
  },
  {
    id: 'dep-2',
    name: 'payment-gateway',
    namespace: 'e-commerce',
    replicas: { ready: 2, total: 2 },
    status: 'Healthy',
    image: 'mcr.microsoft.com/payments:v2.0',
    cpuUsage: '45m',
    memUsage: '128Mi',
    lastUpdated: '15 mins ago'
  },
  {
    id: 'dep-3',
    name: 'legacy-sync-job',
    namespace: 'system',
    replicas: { ready: 0, total: 1 },
    status: 'Failing',
    image: 'mcr.microsoft.com/sync:v0.9',
    cpuUsage: '0m',
    memUsage: '10Mi',
    lastUpdated: '1 hour ago'
  },
  {
    id: 'dep-4',
    name: 'user-auth-service',
    namespace: 'e-commerce',
    replicas: { ready: 1, total: 2 },
    status: 'Degraded',
    image: 'mcr.microsoft.com/auth:v3.1',
    cpuUsage: '80m',
    memUsage: '200Mi',
    lastUpdated: '5 mins ago'
  },
  {
    id: 'dep-5',
    name: 'analytics-dashboard',
    namespace: 'marketing',
    replicas: { ready: 0, total: 3 },
    status: 'Pending',
    image: 'mcr.microsoft.com/analytics:v4.0-rc1',
    cpuUsage: '0m',
    memUsage: '0Mi',
    lastUpdated: 'Just now'
  }
];

export const MOCK_RESOURCES: AzureResource[] = [
  {
    id: 'res-5',
    name: 'aks-prod-cluster-01',
    type: 'AKS',
    location: 'East US',
    status: 'Running',
    subscription: 'Production-L1',
    resourceGroup: 'rg-containers-prod',
    createdAt: '2024-02-10',
    aksMetadata: {
      version: '1.28.3',
      nodeCount: 5,
      deployments: MOCK_AKS_APPS
    }
  },
  {
    id: 'res-1',
    name: 'web-prod-frontend-01',
    type: 'AppService',
    location: 'East US',
    status: 'Running',
    subscription: 'Production-L1',
    resourceGroup: 'rg-web-prod',
    createdAt: '2023-11-12'
  },
  {
    id: 'res-2',
    name: 'sql-inventory-db',
    type: 'SQL',
    location: 'West Europe',
    status: 'Running',
    subscription: 'Production-L1',
    resourceGroup: 'rg-data-services',
    createdAt: '2023-12-05'
  },
  {
    id: 'res-3',
    name: 'vm-worker-node-01',
    type: 'VM',
    location: 'East US 2',
    status: 'Stopped',
    subscription: 'Enterprise Dev/Test',
    resourceGroup: 'rg-compute-dev',
    createdAt: '2024-01-20'
  },
  {
    id: 'res-4',
    name: 'st-archival-logs',
    type: 'Storage',
    location: 'Southeast Asia',
    status: 'Running',
    subscription: 'Pay-As-You-Go',
    resourceGroup: 'rg-storage-main',
    createdAt: '2023-10-01'
  }
];

export const RESOURCE_ICONS: Record<ResourceType, string> = {
  VM: 'fa-server',
  SQL: 'fa-database',
  Storage: 'fa-box-open',
  AppService: 'fa-globe',
  VNet: 'fa-network-wired',
  CosmosDB: 'fa-atom',
  AKS: 'fa-dharmachakra'
};

export const RESOURCE_COLORS: Record<ResourceType, string> = {
  VM: 'text-blue-500 bg-blue-50',
  SQL: 'text-orange-500 bg-orange-50',
  Storage: 'text-green-500 bg-green-50',
  AppService: 'text-purple-500 bg-purple-50',
  VNet: 'text-cyan-500 bg-cyan-50',
  CosmosDB: 'text-pink-500 bg-pink-50',
  AKS: 'text-indigo-500 bg-indigo-50'
};
