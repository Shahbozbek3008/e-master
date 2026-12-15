import { create } from 'zustand';

type AuthFlowState = {
  phone: string;
  code: string;
  resendIn: number;
  sentAt: number;
  googleTicket: string | null;
  googleEmail: string | null;
  setPhone: (phone: string, resendIn: number) => void;
  setCode: (code: string) => void;
  resent: (resendIn: number) => void;
  setGoogle: (ticket: string, email: string) => void;
  clearGoogle: () => void;
};

export const useAuthFlow = create<AuthFlowState>((set) => ({
  phone: '',
  code: '',
  resendIn: 0,
  sentAt: 0,
  googleTicket: null,
  googleEmail: null,
  setPhone: (phone, resendIn) => set({ phone, resendIn, sentAt: Date.now(), code: '' }),
  setCode: (code) => set({ code }),
  resent: (resendIn) => set({ resendIn, sentAt: Date.now() }),
  setGoogle: (googleTicket, googleEmail) => set({ googleTicket, googleEmail }),
  clearGoogle: () => set({ googleTicket: null, googleEmail: null }),
}));

export const linkedGoogleTicket = () => useAuthFlow.getState().googleTicket ?? undefined;
