import {create} from 'zustand';
import httpClient from "@/shared/api/httpClient.js";

// zustand store
//returns object of initial state and methods
const useAuthStore = create((set) => ({ //set - way to update state
  user: null,
  setUser: (user) => set({user}),
  clearUser: () => set({user: null}),

  logout: async () => {
    try {
      await httpClient.post('/api/auth/logout');
    } finally {
      set({user: null});
    }
  },
}));

export const selectIsManager = (state) => {
  if (!state.user || !state.user.authorities) return false;
  return state.user?.authorities.includes('MANAGER');
}

export const selectIsAdmin = (state) => {
  if (!state.user || !state.user.authorities) return false;
  return state.user?.authorities.includes('ADMIN');
}

export default useAuthStore;