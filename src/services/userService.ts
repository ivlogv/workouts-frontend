import { initData } from '@tma.js/sdk-react';
import type { User } from '@/types/workout';

export function getCurrentUser(): User | null {
  const state = initData.state.current;
  if (!state?.user) {
    return null;
  }
  const u = state.user;
  return {
    telegramId: String(u.id),
    firstName: u.firstName ?? '',
    lastName: u.lastName ?? '',
    username: u.username,
  };
}
