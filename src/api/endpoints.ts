import { API_BASE_URL } from '@env';

export const ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/api/auth/login`,
    register: `${API_BASE_URL}/api/auth/register`,
    refresh: `${API_BASE_URL}/api/auth/refresh-token`,
    logout: `${API_BASE_URL}/api/auth/logout`,
    googleLogin: `${API_BASE_URL}/api/auth/google`,
  },
  user: {
    fetchUser: `${API_BASE_URL}/api/users/me`,
    profileImage: `${API_BASE_URL}/api/users/me/profile-image`,
  },
  accounts: {
    fetchAccounts: `${API_BASE_URL}/api/accounts`,
    createAccount: `${API_BASE_URL}/api/accounts`,
    createMultipleAccounts: `${API_BASE_URL}/api/accounts/batch`,
    updateAccount: (accountId: number) =>
      `${API_BASE_URL}/api/accounts/${accountId}`,
    deleteAccount: (accountId: number) =>
      `${API_BASE_URL}/api/accounts/${accountId}`,
  },
  verification: {
    verify: `${API_BASE_URL}/api/verifications/verify`,
    requestCode: `${API_BASE_URL}/api/auth/send-verification-code`,
    sendCode: `${API_BASE_URL}/api/auth/verify-email`,
    recoveryCode: `${API_BASE_URL}/api/auth/forgot-password`,
    passwordReset: `${API_BASE_URL}/api/auth/reset-password`,
  },
  mercadopago: {
    createPaymentLink: (exchangeId: number) =>
      `${API_BASE_URL}/api/mercadopago/payment-link/${exchangeId}`,
  },
} as const;
