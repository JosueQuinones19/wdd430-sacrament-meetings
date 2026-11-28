import MeetingCard from '@/components/MeetingCard';
import MeetingSearch from '@/components/MeetingSearch';
import Pagination from '@/components/Pagination';
import type { Metadata } from 'next';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';

export const metadata: Metadata = {
  title: 'Meetings',
  description:
    'Browse upcoming and past sacrament meeting agendas for Maple Creek 3rd Ward.',
};

export default async function MeetingsPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; page?: string }>;
}) {
  const params = await searchParams;
  const query = params.query ?? '';
  const currentPage = Number(params.page) || 1;

  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <div>
      <MeetingSearch />

      {meetings.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-8">
          No meetings found{query ? ` for "${query}"` : ''}.
        </p>
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
          <Pagination totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}
