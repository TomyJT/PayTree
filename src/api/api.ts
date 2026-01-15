// src/api/api.ts
import axios, { AxiosError } from 'axios';
import { getTokens, saveTokens, clearTokens } from '@/api/auth';
import { ENDPOINTS } from '@/api/endpoints';
import { API_BASE_URL } from '@env';
import { useUserStore } from '@/store/useUserStore';
import { Buffer } from 'buffer';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});
let onAutoLogout: (() => void) | null = null;
export const setAutoLogoutCallback = (cb: () => void) => {
  onAutoLogout = cb;
};

// Agrega Authorization si hay token guardado
api.interceptors.request.use(async config => {
  const url = config.url || '';

  const isAuthRoute =
    url.startsWith(ENDPOINTS.auth.login) ||
    url.startsWith(ENDPOINTS.auth.register) ||
    url.startsWith(ENDPOINTS.auth.refresh);

  if (!isAuthRoute) {
    const tokens = await getTokens();
    if (tokens?.accessToken) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
  }

  return config;
});

// Si 401 → refresca y reintenta una sola vez
api.interceptors.response.use(
  res => res,
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      const user = useUserStore.getState().user;
      if (user?.role === 'GUEST') {
        console.log(
          '[⚠️] 401 detectado para usuario GUEST — ignorando refresh.',
        );
        return Promise.reject(error);
      }
      console.log('[🔁] Token expirado, intentando refrescar...');
      originalRequest._retry = true;

      const tokens = await getTokens();
      if (!tokens?.refreshToken) {
        console.log('[🚫] No hay refresh token, cerrando sesión...');
        await clearTokens();
        onAutoLogout?.();
        return Promise.reject(error);
      }

      try {
        const resp = await axios.post(
          ENDPOINTS.auth.refresh,
          {},
          {
            headers: {
              'Refresh-Token': `Bearer ${tokens.refreshToken}`,
              'Content-Type': 'application/json',
            },
          },
        );
        console.log('[✅] Tokens actualizados:', resp.data);

        const newAccess =
          resp.data?.value || resp.data?.accessToken || resp.data?.jwt;
        const newRefresh = resp.data?.refreshToken ?? tokens.refreshToken;

        if (!newAccess) {
          await clearTokens();
          return Promise.reject(error);
        }

        await saveTokens(newAccess, newRefresh);
        api.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (e) {
        await clearTokens();
        onAutoLogout?.();
        return Promise.reject(e);
      }
    }

    return Promise.reject(error);
  },
);
export function isAccessTokenExpired(token: string): boolean {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;

    const payload = parts[1];
    const decodedJson = Buffer.from(payload, 'base64').toString('utf8');
    const decoded = JSON.parse(decodedJson);

    if (!decoded.exp) return false;

    const nowInSeconds = Math.floor(Date.now() / 1000);
    return decoded.exp < nowInSeconds;
  } catch (e) {
    console.log('[JWT] Error chequeando expiración:', e);
    return false;
  }
}
