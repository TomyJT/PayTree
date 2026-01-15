import { api } from './api';
import { clearTokens, saveTokens } from './auth';
import { ENDPOINTS } from './endpoints';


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

export async function logout() {
  try {
    await api.post(ENDPOINTS.auth.logout);
  } catch (err: any) {
    console.warn(
      'Error al hacer logout en el backend (se ignora):',
      err?.message,
    );
  }

  await clearTokens();
}
// USER

export const fetchUserInfo = async () => {
  const res = await api.get(ENDPOINTS.user.fetchUser);
  return res.data;
};

export const updateUser = async (payload: {
  name: string;
  email: string;
  phone: string;
  categories: { id: number; name: string }[];
  distanceRange: number;
}) => {
  const res = await api.put(ENDPOINTS.user.fetchUser, payload);
  return res.data;
};

export const updateUserOnboarding = async (payload: {
  name?: string;
  username: string;
  email?: string;
  phone?: string;
  type: 'FAMILY' | 'FREELANCER' | 'WORKTEAM';
}) => {
  const res = await api.put(ENDPOINTS.user.fetchUser, payload);
  return res.data;
};

// ACCOUNTS

export const createAccount = async (payload: { bankInfo: string }) => {
  const res = await api.post(ENDPOINTS.accounts.createAccount, payload);
  return res.data;
};

export const updateProfilePicture = async (payload: { file: string }) => {
  const formData = new FormData();

  formData.append('file', {
    // @ts-ignore
    uri: payload.file,
    type: 'image/jpeg',
    name: 'profile.jpg',
  });

  const res = await api.put(ENDPOINTS.user.profileImage, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return res.data;
};

export async function passwordReset(
  email: string,
  code: string,
  password: string,
) {
  const body = {
    email: email.trim(),
    code: code.trim(),
    password: password.trim(),
  };

  try {
    const res = await api.post(ENDPOINTS.verification.passwordReset, body, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    return res.data;
  } catch (error: any) {
    console.log(error?.message);
    throw error;
  }
}
