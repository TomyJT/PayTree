import { useUserStore } from './useUserStore';
// import otros stores si los tenés

export const resetAllStores = () => {
  // 🧼 Limpia info del usuario
  useUserStore.getState().clearUser?.();
  useUserStore.getState().clearLocations?.();
};
