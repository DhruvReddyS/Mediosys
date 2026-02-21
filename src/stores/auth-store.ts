import { create } from "zustand";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
}

interface AuthState {
  user: AuthUser | null;
  activeProfileId: string | null;
  setUser: (user: AuthUser | null) => void;
  clearUser: () => void;
  setActiveProfile: (profileId: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  activeProfileId: null,
  setUser: (user) => set({ user, activeProfileId: user?.id ?? null }),
  clearUser: () => set({ user: null, activeProfileId: null }),
  setActiveProfile: (profileId) => set({ activeProfileId: profileId }),
}));
