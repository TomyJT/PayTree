// src/api/registerService.ts
import { api } from '@/api/api';
import { saveTokens } from '@/api/auth';
import { ENDPOINTS } from './endpoints';

export type RegisterPayload = {
  email: string;
  password: string;
  phone: string;
};

export async function registerUser(payload: RegisterPayload) {
  try {
    const resp = await api.post(ENDPOINTS.auth.register, payload);
    const success = resp.status >= 200 && resp.status < 300;
    if (!success) throw new Error('Registro fallido');

    const accessToken =
      (resp.data as any)?.jwt ||
      (resp.data as any)?.accessToken ||
      (resp.data as any)?.token ||
      (resp.data as any)?.value;

    const refreshToken = (resp.data as any)?.refreshToken ?? '';

    if (!accessToken) {
      throw new Error('El backend no devolvió access token');
    }

    await saveTokens(accessToken, refreshToken);
    return resp.data;
  } catch (err: any) {
    console.log('AXIOS message:', err?.message);
    console.log('AXIOS code:', err?.code);
    console.log('AXIOS status:', err?.response?.status);
    console.log('AXIOS data:', err?.response?.data);
    throw err;
  }
}
