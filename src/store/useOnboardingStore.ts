import { create } from 'zustand';

type UseType = 'FAMILY' | 'FREELANCER' | 'WORKTEAM' | null;

type OnboardingData = {
  userName: string;
  useType: UseType;
  bankInfo: string;
  profileImage: string | null;
};

type OnboardingStore = {
  data: OnboardingData;
  setUserName: (name: string) => void;
  setUseType: (type: UseType) => void;
  setBankInfo: (info: string) => void;
  setProfileImage: (uri: string | null) => void;
  reset: () => void;
};

const initialData: OnboardingData = {
  userName: '',
  useType: null,
  bankInfo: '',
  profileImage: null,
};

export const useOnboardingStore = create<OnboardingStore>(set => ({
  data: initialData,
  setUserName: name => set(state => ({ data: { ...state.data, userName: name } })),
  setUseType: type => set(state => ({ data: { ...state.data, useType: type } })),
  setBankInfo: info => set(state => ({ data: { ...state.data, bankInfo: info } })),
  setProfileImage: uri => set(state => ({ data: { ...state.data, profileImage: uri } })),
  reset: () => set({ data: initialData }),
}));
