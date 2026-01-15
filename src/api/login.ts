import { api } from './api';
import { saveTokens } from './auth';
import { ENDPOINTS } from './endpoints';

//TODO eliminar y dejar todos los servicios centralizados en services.ts

export async function login(email: string, password: string) {
  const body = { email: email.trim(), password: password.trim() };

  try {
    const resp = await api.post(ENDPOINTS.auth.login, body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      timeout: 15000,
    });

    const accessToken = (resp.data as any)?.value;
    console.log(accessToken);

    const refreshToken = (resp.data as any)?.refreshToken ?? '';
    console.log('refresh: ', refreshToken);

    if (!accessToken) throw new Error('El backend no devolvió access token1');

    await saveTokens(accessToken, refreshToken);
    return resp.data;
  } catch (err: any) {
    console.log('LOGIN ERR message:', err?.message);
    console.log('LOGIN ERR status:', err?.response?.status);
    console.log('LOGIN ERR data:', err?.response?.data);
    console.log('LOGIN ERR code:', err?.code);
    throw err;
  }
}
