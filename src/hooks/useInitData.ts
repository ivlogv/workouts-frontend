import { useState, useEffect } from 'react';
import { initData, retrieveLaunchParams } from '@tma.js/sdk-react';
import type { User } from '@/types/workout';

export function useInitData(): {
  user: User | null;
  platform: string;
  isDark: boolean;
} {
  const [user, setUser] = useState<User | null>(null);
  const [platform, setPlatform] = useState<string>('');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const params = retrieveLaunchParams();
    setPlatform(params.tgWebAppPlatform);
    setIsDark(params.tgWebAppThemeParams
      ? params.tgWebAppThemeParams.text_color === '#ffffff'
      : false);

    const initDataState = initData.state;
    if (initDataState?.user) {
      setUser({
        telegramId: String(initDataState.user.id),
        firstName: initDataState.user.first_name ?? '',
        lastName: initDataState.user.last_name ?? '',
        username: initDataState.user.username,
      });
    }
  }, []);

  return { user, platform, isDark };
}
