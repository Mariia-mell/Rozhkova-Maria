import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../api/supabaseClient';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      authLoading: false,
      authError: null,

      // Регистрация нового пользователя в Supabase
      register: async ({ name, email, password }) => {
        set({ authLoading: true, authError: null });
        try {
          const { data, error } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: {
                full_name: name.trim() || 'Мария Рожкова',
              },
            },
          });

          if (error) throw error;

          const supaUser = data.user;
          set({
            user: {
              id: supaUser?.id || 'user-1',
              name: name.trim() || 'Мария Рожкова',
              email: email.trim(),
              role: 'Владелец Газявы',
            },
            isAuthenticated: true,
            authLoading: false,
          });
          return true;
        } catch (err) {
          set({
            authError: err.message || 'Ошибка при регистрации',
            authLoading: false,
          });
          return false;
        }
      },

      // Вход существующего пользователя в Supabase
      login: async ({ email, password }) => {
        set({ authLoading: true, authError: null });
        try {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

          if (error) throw error;

          const supaUser = data.user;
          set({
            user: {
              id: supaUser.id,
              name: supaUser.user_metadata?.full_name || 'Мария Рожкова',
              email: supaUser.email,
              role: 'Владелец Газявы',
            },
            isAuthenticated: true,
            authLoading: false,
          });
          return true;
        } catch (err) {
          set({
            authError: err.message || 'Неверный email или пароль',
            authLoading: false,
          });
          return false;
        }
      },

      // Выход из аккаунта
      logout: async () => {
        await supabase.auth.signOut();
        set({
          user: null,
          isAuthenticated: false,
          authError: null,
        });
      },

      clearAuthError: () => set({ authError: null }),
    }),
    {
      name: 'pet-care-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
