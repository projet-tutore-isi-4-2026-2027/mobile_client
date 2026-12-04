import { create } from 'zustand';

export type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

type AuthState = {
  status: AuthStatus;
  setStatus: (status: AuthStatus) => void;
};

/** État local de la session (Zustand), lu par la navigation pour choisir les écrans accessibles. */
export const useAuthStore = create<AuthState>((set) => ({
  status: 'loading',
  setStatus: (status) => set({ status }),
}));
