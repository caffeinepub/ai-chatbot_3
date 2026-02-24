import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UsageStats } from '../backend';

export function useGetUsageStats() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UsageStats>({
    queryKey: ['usageStats'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getUsageStats();
    },
    enabled: !!actor && !actorFetching,
  });
}
