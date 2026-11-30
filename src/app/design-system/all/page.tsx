import type { Metadata } from 'next';
import { Showcase } from './Showcase';

export const metadata: Metadata = { title: 'All components' };

export default function AllComponents() {
  return <Showcase />;
}
