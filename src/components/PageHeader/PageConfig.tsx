import { useEffect } from 'react';
import { usePageStore, type Accessory } from '@/store/page.store';

interface PageConfigProps {
  title: string;
  subtitle?: string;
  rightAccessory?: Accessory[];
}

export function PageConfig({ title, subtitle, rightAccessory }: PageConfigProps) {
  const setPageDetails = usePageStore((state) => state.setPageDetails);

  useEffect(() => {
    setPageDetails(title, subtitle, rightAccessory);
    return () => setPageDetails('', '', []);
  }, [title, subtitle, rightAccessory, setPageDetails]);

  return null;
}
