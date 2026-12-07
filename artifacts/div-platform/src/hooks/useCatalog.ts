import { useQuery } from '@tanstack/react-query';
import { developers as sampleDevelopers, type Developer } from '@/data/developers';
import { templates as sampleTemplates, type Template } from '@/data/templates';
import { fetchDevelopers, fetchStats, fetchTemplates, type Stats } from '@/lib/api';

// The API is the source of truth; the bundled sample data is the offline
// fallback so the static build keeps working without a server.
export function useDevelopers() {
  const query = useQuery({
    queryKey: ['developers'],
    queryFn: () => fetchDevelopers(),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const developers: Developer[] = query.data ?? sampleDevelopers;

  return {
    developers,
    live: Boolean(query.data),
    isLoading: query.isLoading,
  };
}

export function useTemplates() {
  const query = useQuery({
    queryKey: ['templates'],
    queryFn: () => fetchTemplates(),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const templates: Template[] = query.data ?? sampleTemplates;

  return {
    templates,
    live: Boolean(query.data),
    isLoading: query.isLoading,
  };
}

export function useStats() {
  return useQuery<Stats>({
    queryKey: ['stats'],
    queryFn: fetchStats,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
