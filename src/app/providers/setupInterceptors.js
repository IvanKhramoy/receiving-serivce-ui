import { setAuthHandlers } from '@/shared/api/httpClient';
import { useAuthStore } from '@/entities/user/model';

// connects httpClient to zustand-store
export const setupInterceptors = () => {
  setAuthHandlers({
    onUnauthorized: () => {
      useAuthStore.getState().clearUser();
    }
  });
};