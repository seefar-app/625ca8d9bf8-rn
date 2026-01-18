import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isOnboarded: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  setOnboarded: (value: boolean) => void;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  role: User['role'];
}

const mockUser: User = {
  id: '1',
  name: 'Alex Thompson',
  email: 'alex.thompson@company.com',
  phone: '+1 (555) 123-4567',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  role: 'sales_rep',
  teamId: 'team-1',
  quota: 150000,
  quotaProgress: 87500,
  isActive: true,
  createdAt: new Date('2023-01-15'),
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isOnboarded: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({ user: mockUser, isAuthenticated: true, isLoading: false });
  },

  signup: async (data: SignupData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const newUser: User = {
      ...mockUser,
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      role: data.role,
    };
    set({ user: newUser, isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, isOnboarded: false });
  },

  setOnboarded: (value: boolean) => {
    set({ isOnboarded: value });
  },
}));