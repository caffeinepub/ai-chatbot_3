import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useToggleSubscription() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      
      // Get current subscription status
      const currentStatus = queryClient.getQueryData<boolean>(['subscriptionStatus']);
      
      // Toggle subscription based on current status
      if (currentStatus) {
        await actor.unsubscribeFromUpdates();
      } else {
        await actor.subscribeToUpdates();
      }
    },
    onSuccess: () => {
      // Invalidate subscription status to refresh UI
      queryClient.invalidateQueries({ queryKey: ['subscriptionStatus'] });
    },
  });
}
