import { api } from './api';
import { saveTokens } from './auth';
import { ENDPOINTS } from './endpoints';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export async function loginWithGoogle() {
  try {
    const userInfo = await GoogleSignin.signIn();
    const idToken = userInfo.data?.idToken;
    if (!idToken) throw new Error('No se pudo obtener idToken de Google');

    const resp = await api.post(
      ENDPOINTS.auth.googleLogin,
      { idToken },
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        timeout: 15000,
      },
    );

    const accessToken = (resp.data as any)?.value;
    const refreshToken = (resp.data as any)?.refreshToken ?? '';

    if (!accessToken) throw new Error('El backend no devolvió access token');

    await saveTokens(accessToken, refreshToken);

    return resp.data;
  } catch (err) {
    console.log('GOOGLE LOGIN ERR:', err);
    throw err;
  }
}
