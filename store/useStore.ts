import { create } from 'zustand';
import { Lead, Deal, Activity, DashboardStats, User } from '@/types';

interface StoreState {
  leads: Lead[];
  deals: Deal[];
  activities: Activity[];
  dashboardStats: DashboardStats;
  isLoading: boolean;
  
  // Actions
  fetchLeads: () => Promise<void>;
  fetchDeals: () => Promise<void>;
  fetchActivities: () => Promise<void>;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  updateLeadStatus: (leadId: string, status: Lead['status']) => void;
  updateDealStage: (dealId: string, stage: Deal['stage']) => void;
  getLeadById: (id: string) => Lead | undefined;
  getDealById: (id: string) => Deal | undefined;
}

const mockTeamMembers: User[] = [
  {
    id: '1',
    name: 'Alex Thompson',
    email: 'alex@company.com',
    phone: '+1 555-0101',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    role: 'sales_rep',
    teamId: 'team-1',
    quota: 150000,
    quotaProgress: 87500,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@company.com',
    phone: '+1 555-0102',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    role: 'sales_rep',
    teamId: 'team-1',
    quota: 120000,
    quotaProgress: 95000,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Marcus Johnson',
    email: 'marcus@company.com',
    phone: '+1 555-0103',
    avatar: 'https://randomuser.me/api/portraits/men/67.jpg',
    role: 'manager',
    teamId: 'team-1',
    quota: 500000,
    quotaProgress: 320000,
    isActive: true,
    createdAt: new Date(),
  },
];

const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Jennifer Martinez',
    company: 'TechVentures Inc.',
    email: 'jennifer@techventures.com',
    phone: '+1 555-0201',
    status: 'qualified',
    assignedToId: '1',
    value: 45000,
    source: 'website',
    notes: 'Interested in enterprise plan. Follow up next week.',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Robert Kim',
    company: 'Global Solutions Ltd.',
    email: 'robert.kim@globalsolutions.com',
    phone: '+1 555-0202',
    status: 'new',
    assignedToId: '1',
    value: 28000,
    source: 'referral',
    notes: 'Referred by existing customer. High potential.',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: '3',
    name: 'Amanda Foster',
    company: 'Innovate Labs',
    email: 'amanda@innovatelabs.io',
    phone: '+1 555-0203',
    status: 'contacted',
    assignedToId: '2',
    value: 67000,
    source: 'event',
    notes: 'Met at SaaS Connect conference. Very engaged.',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-14'),
  },
  {
    id: '4',
    name: 'David Chen',
    company: 'NextGen Dynamics',
    email: 'david@nextgendynamics.com',
    phone: '+1 555-0204',
    status: 'qualified',
    assignedToId: '1',
    value: 89000,
    source: 'cold_call',
    notes: 'Looking for Q2 implementation. Decision maker involved.',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-16'),
  },
  {
    id: '5',
    name: 'Lisa Wang',
    company: 'Horizon Tech',
    email: 'lisa.wang@horizontech.com',
    phone: '+1 555-0205',
    status: 'new',
    assignedToId: '2',
    value: 35000,
    source: 'social',
    notes: 'Reached out via LinkedIn. Scheduling discovery call.',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
  },
];

const mockDeals: Deal[] = [
  {
    id: '1',
    leadId: '1',
    title: 'TechVentures Enterprise Deal',
    value: 45000,
    stage: 'proposal',
    probability: 60,
    closeDate: new Date('2024-02-28'),
    ownerId: '1',
    notes: 'Proposal sent. Waiting for stakeholder review.',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    leadId: '4',
    title: 'NextGen Platform Integration',
    value: 89000,
    stage: 'negotiation',
    probability: 75,
    closeDate: new Date('2024-02-15'),
    ownerId: '1',
    notes: 'Final pricing discussions. Legal review in progress.',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-16'),
  },
  {
    id: '3',
    leadId: '3',
    title: 'Innovate Labs Annual Contract',
    value: 67000,
    stage: 'qualification',
    probability: 40,
    closeDate: new Date('2024-03-15'),
    ownerId: '2',
    notes: 'Conducting needs assessment. Demo scheduled.',
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-14'),
  },
];

const mockActivities: Activity[] = [
  {
    id: '1',
    userId: '1',
    dealId: '1',
    leadId: '1',
    type: 'call',
    title: 'Discovery Call with Jennifer',
    duration: 45,
    notes: 'Discussed pain points and requirements. Very interested in automation features.',
    timestamp: new Date('2024-01-15T14:30:00'),
    completed: true,
  },
  {
    id: '2',
    userId: '1',
    dealId: '2',
    leadId: '4',
    type: 'meeting',
    title: 'Contract Review Meeting',
    duration: 60,
    notes: 'Reviewed terms with legal team. Minor revisions needed.',
    timestamp: new Date('2024-01-16T10:00:00'),
    completed: true,
  },
  {
    id: '3',
    userId: '1',
    type: 'email',
    title: 'Follow-up: Proposal Details',
    notes: 'Sent detailed breakdown of implementation timeline.',
    timestamp: new Date('2024-01-16T16:00:00'),
    completed: true,
  },
  {
    id: '4',
    userId: '1',
    dealId: '1',
    leadId: '1',
    type: 'task',
    title: 'Prepare Custom Demo',
    notes: 'Create tailored demo showcasing enterprise features.',
    timestamp: new Date('2024-01-18T09:00:00'),
    completed: false,
  },
  {
    id: '5',
    userId: '2',
    dealId: '3',
    leadId: '3',
    type: 'meeting',
    title: 'Product Demo - Innovate Labs',
    duration: 90,
    notes: 'Full platform walkthrough. Attendees very engaged.',
    timestamp: new Date('2024-01-14T15:00:00'),
    completed: true,
  },
];

const mockDashboardStats: DashboardStats = {
  totalRevenue: 87500,
  revenueChange: 12.5,
  dealsWon: 8,
  dealsWonChange: 33.3,
  newLeads: 24,
  newLeadsChange: 15.0,
  conversionRate: 28.5,
  conversionRateChange: 5.2,
  activitiesThisWeek: 42,
  pipelineValue: 201000,
};

export const useStore = create<StoreState>((set, get) => ({
  leads: mockLeads,
  deals: mockDeals,
  activities: mockActivities,
  dashboardStats: mockDashboardStats,
  isLoading: false,

  fetchLeads: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));
    set({ leads: mockLeads, isLoading: false });
  },

  fetchDeals: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));
    set({ deals: mockDeals, isLoading: false });
  },

  fetchActivities: async () => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));
    set({ activities: mockActivities, isLoading: false });
  },

  addActivity: (activity) => {
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
    };
    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));
  },

  updateLeadStatus: (leadId, status) => {
    set((state) => ({
      leads: state.leads.map((lead) =>
        lead.id === leadId ? { ...lead, status, updatedAt: new Date() } : lead
      ),
    }));
  },

  updateDealStage: (dealId, stage) => {
    const probabilities: Record<Deal['stage'], number> = {
      prospecting: 10,
      qualification: 25,
      proposal: 50,
      negotiation: 75,
      closed_won: 100,
      closed_lost: 0,
    };
    set((state) => ({
      deals: state.deals.map((deal) =>
        deal.id === dealId
          ? { ...deal, stage, probability: probabilities[stage], updatedAt: new Date() }
          : deal
      ),
    }));
  },

  getLeadById: (id) => {
    return get().leads.find((lead) => lead.id === id);
  },

  getDealById: (id) => {
    return get().deals.find((deal) => deal.id === id);
  },
}));