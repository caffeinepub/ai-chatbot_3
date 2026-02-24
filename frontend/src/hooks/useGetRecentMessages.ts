import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message } from '../backend';

export function useGetRecentMessages() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['recentMessages'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getRecentMessages();
    },
    enabled: !!actor && !actorFetching,
  });
}
