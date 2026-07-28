import { initData } from '@tma.js/sdk-react';
import type { User } from '@/types/workout';

export function getCurrentUser(): User | null {
  const state = initData.state;
  if (!state?.user) {
    return null;
  }
  return {
    telegramId: String(state.user.id),
    firstName: state.user.firstName ?? '',
    lastName: state.user.lastName ?? '',
    username: state.user.username,
  };
}
