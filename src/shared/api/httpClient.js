import axios from 'axios';

const getCookie = (name) => {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true, // to send and receive cookies (APP_SESSION, XSRF-TOKEN)
})

let authHandlers = {
  onUnauthorized: () => {}
};

export const setAuthHandlers = (handlers) => { // to implement real handlers
  authHandlers = handlers;
};

const MUTATING_METHODS = ['post', 'put', 'patch', 'delete'];

httpClient.interceptors.request.use((config) => {
  const method = config.method?.toLowerCase();
  const url = config.url ?? '';
  const isLoginRequest = url.includes('/api/auth/login');
  const isAuthEndpoint = isLoginRequest || url.includes('/api/auth/logout');

  // put XSRF-token to mutating requests (except /login)
  if (MUTATING_METHODS.includes(method) && !isLoginRequest) {
    const csrfToken = getCookie('XSRF-TOKEN');
    if(csrfToken) {
      config.headers['X-XSRF-TOKEN'] = csrfToken;
    }
  }

  // put uniq X-Id.-Key to POST-requests (except /login & /logout)
  if (method === 'post' && !isAuthEndpoint) {
    config.headers['X-Idempotency-Key'] = crypto.randomUUID();
  }

  return config;
})

httpClient.interceptors.response.use(
  (response) => response, // pass successful responses further
  (error) => {
    const url = error.config?.url ?? '';
    // /login 401 - incorrect password; /me 401 - unauthorized (-> useInitAuth)
    const isAuthCheck = url.includes('/api/auth/login') || url.includes('/api/auth/me');

    if (error.response?.status === 401 && !isAuthCheck) {
      authHandlers.onUnauthorized(); // logout if 401 and not auth-check
    }
    return Promise.reject(error); // pass error further (to LoginForm / useQuery can handle it)
  }
)

export default httpClient;
