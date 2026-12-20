import type { Metadata } from 'next';
import { LokerClient } from './LokerClient';
import { fetchJobs } from '@/lib/jobs';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'Lowongan Kerja Sukabumi',
  description: 'Temukan peluang karir dan pekerjaan terkini di Kota & Kabupaten Sukabumi.',
  openGraph: {
    title: 'Lowongan Kerja Sukabumi | JurnalWave',
    description: 'Temukan peluang karir dan pekerjaan terkini di Kota & Kabupaten Sukabumi.',
  },
};

export default async function LokerPage() {
  const jobs = await fetchJobs();
  return <LokerClient initialJobs={jobs} />;
}
