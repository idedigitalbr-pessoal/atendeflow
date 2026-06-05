import { create } from 'zustand';
import { User } from '../types/user';
import { mockUsers } from '../lib/mock-data';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: mockUsers[0], // Mocked as logged in for now
  isAuthenticated: true,
  login: async (email) => {
    // Simular delay
    await new Promise(r => setTimeout(r, 500));
    set({ user: mockUsers[0], isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}));
