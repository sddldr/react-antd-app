import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types/user';

interface UserState {
  userInfo: User | null;
  token: string;

  setUserInfo: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userInfo: null,
      token: '',

      setUserInfo: (user) =>
        set({
          userInfo: user,
          token: user.token,
        }),

      logout: () =>
        set({
          userInfo: null,
          token: '',
        }),
    }),
    {
      name: 'user-storage',
    },
  ),
);