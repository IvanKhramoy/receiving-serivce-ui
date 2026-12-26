import { create } from 'zustand';
import { decodeJwt} from "@/shared/lib/decodeJwt";
import { tokenStorage} from "@/shared/api/tokenStorage";



// ================ mock authentication ======================
const isMockMode = import.meta.env.VITE_USE_MOCK === 'true';

const MOCK_USER = {
  id: '11111111-1111-1111-1111-111111111111',
  nickname: 'Kamushek',
  email: 'mock_user@waregang.com',
  warehouseId: 'WH-001',
  authorities: ['MANAGER'],
}
// =============================================
const buildUserFromToken = (accessToken) => {
  const claims = decodeJwt(accessToken);
  console.log(claims)
  if (!claims) return null;
  return {
    id: claims.id,
    nickname: claims.nickname,
    email: claims.sub,
    warehouseId: claims.warehouseId,
    authorities: claims.authorities,
  }
}

// const initialAccessToken = tokenStorage.getAccessToken();
const initialAccessToken = isMockMode ? 'mock-access-token' : tokenStorage.getAccessToken();
const initialRefreshToken = isMockMode ? 'mock-refresh-token' : tokenStorage.getRefreshToken();

// zustand store
//returns object of initial state and methods
const useAuthStore = create((set) => ({ //set - way to update state
  accessToken: initialAccessToken,
  // refreshToken:  tokenStorage.getRefreshToken(),
  refreshToken:  initialRefreshToken,
  // user: initialAccessToken ? buildUserFromToken(initialAccessToken) : null,
  user: isMockMode ? MOCK_USER : (initialAccessToken ? buildUserFromToken(initialAccessToken) : null),

  setTokens: (accessToken, refreshToken) => { // автоматический ререндер
    if (!isMockMode) {
      tokenStorage.setTokens(accessToken, refreshToken)
    }
    set({
      accessToken,
      refreshToken,
      user: isMockMode ? MOCK_USER : buildUserFromToken(accessToken),
    });
    // tokenStorage.setTokens(accessToken, refreshToken);
    // set({ accessToken, refreshToken, user: buildUserFromToken(accessToken) })
  },

  logout: () => { // +блокировка доступа
    if (!isMockMode) {
      tokenStorage.clearTokens();
    }
    // tokenStorage.clearTokens();
    set( {accessToken: null, refreshToken: null, user: null} )
  }
}))

export const selectIsManager = (state) => {
  if (!state.user || !state.user?.authorities) return false;
  return state.user?.authorities.includes('MANAGER');
}

export const selectIsAdmin = (state) => {
  if (!state.user || !state.user?.authorities) return false;
  return state.user?.authorities.includes('ADMIN');
}

export default useAuthStore;