import { fetchUserInfo } from '@/api/services';
import { create } from 'zustand';

type ProfileImage = {
  id: number;
  fileName: string;
  originalFilename: string;
  contentType: string;
  fileType: string;
  url: string;
  createdAt: string;
};

export type UserInfo = {
  id: number;
  email: string;
  emailVerified: boolean;
  biometricVerified: boolean;
  name: string;
  phone: string;
  distanceRange: number;
  profileImage: ProfileImage;
  role: string;
  createdAt: string;
  updatedAt: string;
  isVerified: boolean;
};
type UserStore = {
  user: UserInfo | null;
  loading: boolean;
  error: string | null;
  getUserInfo: (force?: boolean) => Promise<UserInfo | null>;
  clearUser: () => void;
};

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  clearUser: () => set({ user: null }),
  getUserInfo: async (force = false) => {
    const { user } = get();
    if (user && !force) return user;

    try {
      set({ loading: true, error: null });
      const data = await fetchUserInfo();
      if (!data || !data.id) throw new Error('Datos inválidos del usuario');
      set({ user: data, loading: false });
      return data;
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
}));
