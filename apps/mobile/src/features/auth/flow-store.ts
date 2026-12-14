import { create } from 'zustand';

type AuthFlowState = {
  phone: string;
  code: string;
  resendIn: number;
  sentAt: number;
  setPhone: (phone: string, resendIn: number) => void;
  setCode: (code: string) => void;
  resent: (resendIn: number) => void;
};

export const useAuthFlow = create<AuthFlowState>((set) => ({
  phone: '',
  code: '',
  resendIn: 0,
  sentAt: 0,
  setPhone: (phone, resendIn) => set({ phone, resendIn, sentAt: Date.now(), code: '' }),
  setCode: (code) => set({ code }),
  resent: (resendIn) => set({ resendIn, sentAt: Date.now() }),
}));
