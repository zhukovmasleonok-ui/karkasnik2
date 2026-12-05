import type { Metadata } from 'next';
import { TechClusterPage } from '@/components/tech/TechClusterPage';
import { pagesMeta } from '@/content/site';

export const metadata: Metadata = {
  title: pagesMeta.karkasCluster.title,
  description: pagesMeta.karkasCluster.description,
};

export default function KarkasnoePage() {
  return <TechClusterPage which="prefab" />;
}
