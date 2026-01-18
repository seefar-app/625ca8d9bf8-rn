export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: 'sales_rep' | 'manager' | 'admin';
  teamId: string;
  quota: number;
  quotaProgress: number;
  isActive: boolean;
  createdAt: Date;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'new' | 'contacted' | 'qualified' | 'not_interested' | 'lost';
  assignedToId: string;
  value: number;
  source: 'website' | 'referral' | 'cold_call' | 'event' | 'social';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Deal {
  id: string;
  leadId: string;
  lead?: Lead;
  title: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  probability: number;
  closeDate: Date;
  ownerId: string;
  owner?: User;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  userId: string;
  user?: User;
  dealId?: string;
  deal?: Deal;
  leadId?: string;
  lead?: Lead;
  type: 'call' | 'meeting' | 'email' | 'note' | 'task';
  title: string;
  duration?: number;
  notes?: string;
  timestamp: Date;
  completed: boolean;
}

export interface Team {
  id: string;
  name: string;
  managerId: string;
  manager?: User;
  members?: User[];
  createdAt: Date;
}

export interface Expense {
  id: string;
  userId: string;
  amount: number;
  category: 'travel' | 'meals' | 'supplies' | 'client_entertainment' | 'other';
  description: string;
  receiptUrl?: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'reimbursed';
  createdAt: Date;
}

export interface Metric {
  id: string;
  userId: string;
  period: string;
  callsLogged: number;
  dealsWon: number;
  revenue: number;
  conversionRate: number;
}

export interface DashboardStats {
  totalRevenue: number;
  revenueChange: number;
  dealsWon: number;
  dealsWonChange: number;
  newLeads: number;
  newLeadsChange: number;
  conversionRate: number;
  conversionRateChange: number;
  activitiesThisWeek: number;
  pipelineValue: number;
}

export type LeadStatus = Lead['status'];
export type DealStage = Deal['stage'];
export type ActivityType = Activity['type'];
export type ExpenseStatus = Expense['status'];
export type UserRole = User['role'];