import { useEffect } from 'react';
import { useAppConfigStore } from '@/store/appConfig.store';

export function AppConfigProvider({ children }: { children: React.ReactNode }) {
  const appScale = useAppConfigStore((state) => state.appScale);

  useEffect(() => {
    // Apply the scale to the root HTML element
    document.documentElement.style.setProperty('--app-scale', appScale.toString());
  }, [appScale]);

  return <>{children}</>;
}
