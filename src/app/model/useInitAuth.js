import { useState, useEffect } from 'react';
import { useAuthStore } from '@/entities/user/model';
import httpClient from "@/shared/api/httpClient.js";

export const useInitAuth = () => {
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const initAuth = async () => {
      const {setUser, clearUser} = useAuthStore.getState();

      try {
        const { data } = await httpClient.get('/api/auth/me');
        if (isMounted) {
          setUser(data); // if 200
        }
      } catch {
        if (isMounted) {
          clearUser(); // 401 / error
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    };
    initAuth();
    return () => {
      isMounted = false;
    }
  }, []);

  return isInitializing;
};