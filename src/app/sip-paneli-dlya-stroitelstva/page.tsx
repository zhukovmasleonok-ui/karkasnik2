import type { Metadata } from 'next';
import { TechClusterPage } from '@/components/tech/TechClusterPage';
import { pagesMeta } from '@/content/site';

export const metadata: Metadata = {
  title: pagesMeta.sipCluster.title,
  description: pagesMeta.sipCluster.description,
};

export default function SipPaneliPage() {
  return <TechClusterPage which="sip" />;
}
